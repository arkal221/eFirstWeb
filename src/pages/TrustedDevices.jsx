// src/pages/TrustedDevices.jsx
import React from 'react';
import { MonitorSmartphone, Trash2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const formatDate = (timestamp) => {
  if (!timestamp) return '-';
  try {
    return new Date(timestamp).toLocaleString('fr-FR');
  } catch {
    return '-';
  }
};

const TrustedDevices = ({ darkMode = false }) => {
  const { user, getTrustedDevicesForUser, revokeTrustedDevice, currentDeviceId } = useAuth();
  const devices = getTrustedDevicesForUser();

  const titleColor = darkMode ? 'text-white' : 'text-gray-900';
  const textColor = darkMode ? 'text-gray-300' : 'text-gray-600';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className={`text-2xl font-bold ${titleColor}`}>Appareils de confiance</h2>
          <p className={`mt-1 text-sm ${textColor}`}>
            Gérez les ordinateurs et navigateurs autorisés à se connecter sans OTP pour votre profil.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs rounded-full px-3 py-1 border border-emerald-500/50 bg-emerald-50/70 text-emerald-700">
          <ShieldCheck size={14} />
          <span>{user ? user.id : 'Utilisateur'}</span>
        </div>
      </div>

      {/* Liste des devices */}
      <div
        className={
          'rounded-2xl border p-4 md:p-5 shadow-sm ' +
          (darkMode ? 'bg-black/40 border-white/10' : 'bg-white/90 border-gray-200')
        }
      >
        {devices.length === 0 ? (
          <p className={`text-sm ${textColor}`}>
            Aucun appareil de confiance enregistré pour le moment. Lors de votre prochaine connexion
            avec OTP, l’appareil pourra être ajouté automatiquement.
          </p>
        ) : (
          <div className="space-y-3">
            {devices.map((dev) => {
              const isCurrent = dev.deviceId === currentDeviceId;
              return (
                <div
                  key={dev.deviceId}
                  className={
                    'flex items-center justify-between gap-3 rounded-xl border px-3 py-3 text-sm ' +
                    (darkMode
                      ? 'bg-black/60 border-white/10'
                      : 'bg-gray-50 border-gray-200')
                  }
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                      <MonitorSmartphone size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {isCurrent ? 'Cet appareil (navigateur actuel)' : 'Autre appareil'}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        ID : <span className="font-mono text-[11px]">{dev.deviceId}</span>
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Ajouté le : {formatDate(dev.addedAt)}
                      </p>
                    </div>
                  </div>
                  {!isCurrent && (
                    <button
                      type="button"
                      onClick={() => revokeTrustedDevice(dev.deviceId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-medium text-red-700 hover:bg-red-100"
                    >
                      <Trash2 size={13} />
                      Révoquer
                    </button>
                  )}
                  {isCurrent && (
                    <span className="text-[11px] font-semibold text-emerald-600">
                      Appareil actuel
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p className={`text-[11px] ${textColor}`}>
        La révocation d’un appareil signifie qu’une prochaine connexion depuis celui‑ci nécessitera
        de nouveau un code OTP.
      </p>
    </div>
  );
};

export default TrustedDevices;
