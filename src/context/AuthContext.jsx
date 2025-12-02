// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

const AUTH_TOKEN_KEY = 'efirst_auth_token';
const CURRENT_USER_KEY = 'efirst_current_user';
const DEVICE_ID_KEY = 'efirst_device_id';
const TRUSTED_DEVICES_KEY = 'efirst_trusted_devices_v2';

function getOrCreateDeviceId() {
  try {
    let id = localStorage.getItem(DEVICE_ID_KEY);
    if (!id) {
      id = 'dev-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
  } catch {
    return 'dev-unknown';
  }
}

function loadTrustedDevices() {
  try {
    const raw = localStorage.getItem(TRUSTED_DEVICES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTrustedDevices(list) {
  try {
    localStorage.setItem(TRUSTED_DEVICES_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState(null); // { id, name }
  const [currentDeviceId, setCurrentDeviceId] = useState(null);

  // login en 2 étapes
  const [otpRequired, setOtpRequired] = useState(false);
  const [pendingUserId, setPendingUserId] = useState(null);
  const [pendingDeviceId, setPendingDeviceId] = useState(null);
  const [loginError, setLoginError] = useState('');

  // ✅ OTP réellement généré
  const [otpCode, setOtpCode] = useState(null); // string à 6 chiffres

  // ✅ nouveau : état de chargement pendant la connexion
  const [loginLoading, setLoginLoading] = useState(false);

  // init : token + user + deviceId
  useEffect(() => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);

    if (token && savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        setIsAuthenticated(true);
      } catch {
        setUser(null);
      }
    }

    const devId = getOrCreateDeviceId();
    setCurrentDeviceId(devId);

    setLoading(false);
  }, []);

  /**
   * Étape 1 : l’utilisateur donne son identifiant.
   * On regarde si (userId, deviceId) existe déjà dans trustedDevices.
   *  - Oui → login direct, pas d’OTP.
   *  - Non → on demande un OTP (généré ici).
   */
  const startLogin = (identifier /*, password */) => {
    if (loginLoading) return; // évite double-clic

    setLoginError('');

    if (!identifier) {
      setLoginError("L'identifiant est obligatoire.");
      return;
    }

    const deviceId = currentDeviceId || getOrCreateDeviceId();
    const allDevices = loadTrustedDevices();

    const alreadyTrusted = allDevices.some(
      (entry) => entry.userId === identifier && entry.deviceId === deviceId
    );

    const fakeUser = {
      id: identifier,
      name: identifier,
    };

    if (alreadyTrusted) {
      // device déjà trusté pour CE user → login direct avec un "faux" délai
      setLoginLoading(true);

      setTimeout(() => {
        localStorage.setItem(AUTH_TOKEN_KEY, 'dummy-token');
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(fakeUser));
        setUser(fakeUser);
        setIsAuthenticated(true);
        setOtpRequired(false);
        setPendingUserId(null);
        setPendingDeviceId(null);
        setOtpCode(null);
        setLoginError('');
        setLoginLoading(false);
      }, 800); // 0.8s juste pour voir le spinner
    } else {
      // 🔐 on passe en mode "OTP requis" + génération du code
      const generated = String(
        Math.floor(100000 + Math.random() * 900000) // 6 chiffres
      );

      setOtpRequired(true);
      setPendingUserId(identifier);
      setPendingDeviceId(deviceId);
      setOtpCode(generated);

      console.log('[DEMO OTP] Code généré pour', identifier, 'sur', deviceId, ':', generated);
    }
  };

  /**
   * Étape 2 : l’utilisateur saisit l’OTP.
   * On compare avec le code généré dans startLogin.
   */
  const verifyOtp = (code) => {
    if (loginLoading) return false;

    if (!pendingUserId || !pendingDeviceId) {
      setLoginError("Aucune tentative de connexion en attente.");
      return false;
    }

    if (!otpCode) {
      setLoginError("Aucun code OTP n'a été généré.");
      return false;
    }

    if (code !== otpCode) {
      setLoginError('Code OTP incorrect.');
      return false;
    }

    setLoginLoading(true);

    // On simule un petit délai d’appel API
    setTimeout(() => {
      // OTP correct → on enregistre ce couple (user, device) comme “trusted”
      const allDevices = loadTrustedDevices();
      const already = allDevices.some(
        (e) => e.userId === pendingUserId && e.deviceId === pendingDeviceId
      );
      const newList = already
        ? allDevices
        : [
            ...allDevices,
            {
              userId: pendingUserId,
              deviceId: pendingDeviceId,
              addedAt: Date.now(),
            },
          ];
      saveTrustedDevices(newList);

      const fakeUser = {
        id: pendingUserId,
        name: pendingUserId,
      };

      localStorage.setItem(AUTH_TOKEN_KEY, 'dummy-token');
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(fakeUser));

      setUser(fakeUser);
      setIsAuthenticated(true);
      setOtpRequired(false);
      setPendingUserId(null);
      setPendingDeviceId(null);
      setOtpCode(null);
      setLoginError('');
      setLoginLoading(false);
    }, 900);

    return true;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
    setIsAuthenticated(false);
    setUser(null);
    // on ne touche PAS aux trustedDevices : le device reste trusté pour ce user
  };

  // Liste des devices de confiance pour l’utilisateur courant
  const getTrustedDevicesForUser = () => {
    if (!user) return [];
    const all = loadTrustedDevices();
    return all
      .filter((entry) => entry.userId === user.id)
      .map((entry) => ({
        ...entry,
        isCurrentDevice: entry.deviceId === currentDeviceId,
      }));
  };

  // Révocation d’un device pour le user courant
  const revokeTrustedDevice = (deviceId) => {
    if (!user) return;
    const all = loadTrustedDevices();
    const filtered = all.filter(
      (entry) => !(entry.userId === user.id && entry.deviceId === deviceId)
    );
    saveTrustedDevices(filtered);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        loading,
        user,
        currentDeviceId,

        otpRequired,
        otpCode,
        loginError,

        loginLoading,   // 👈 important pour le spinner

        startLogin,
        verifyOtp,
        logout,

        getTrustedDevicesForUser,
        revokeTrustedDevice,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
