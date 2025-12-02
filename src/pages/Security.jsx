// src/pages/Security.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  AlertTriangle,
  EyeOff,
  ArrowLeft,
  Smartphone,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Security = ({ darkMode = false }) => {
  const navigate = useNavigate();

  const {
    user,
    currentDeviceId,
    getTrustedDevicesForUser,
    revokeTrustedDevice,
  } = useAuth();

  const [trustedDevices, setTrustedDevices] = useState(
    () => getTrustedDevicesForUser() // état initial
  );

  // Quand l'utilisateur change / ou le device change → on recharge la liste
  useEffect(() => {
    setTrustedDevices(getTrustedDevicesForUser());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, currentDeviceId]);

  const handleRevoke = (deviceId) => {
    if (
      window.confirm(
        "Voulez-vous vraiment retirer cet appareil de la liste de confiance ?\n" +
          "Un OTP sera demandé à la prochaine connexion depuis cet appareil."
      )
    ) {
      revokeTrustedDevice(deviceId);
      // on recharge la liste après suppression
      setTrustedDevices(getTrustedDevicesForUser());
    }
  };

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textColor = darkMode ? "text-gray-300" : "text-gray-600";
  const cardBg = darkMode
    ? "bg-black/40 border-white/10"
    : "bg-white/80 border-gray-200";

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-full border border-gray-300 bg-white/80 px-2.5 py-2 hover:bg-gray-100 dark:bg-black/30 dark:border-white/10"
          >
            <ArrowLeft
              size={18}
              className={darkMode ? "text-gray-100" : "text-gray-700"}
            />
          </button>

          <div>
            <h2 className={`text-3xl font-bold ${titleColor}`}>Sécurité</h2>
            <p className={`mt-1 text-sm ${textColor}`}>
              Protégez vos comptes et vos données grâce aux bonnes pratiques de
              sécurité eFirst.
            </p>
          </div>
        </div>
      </div>

      {/* BLOCS SÉCURITÉ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#e0f8f0] text-emerald-600 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <p className={`text-sm font-semibold ${titleColor}`}>
              Authentification renforcée
            </p>
          </div>
          <p className={`text-xs ${textColor}`}>
            Connexion par mot de passe fort, code SMS, empreinte ou Face ID,
            selon votre appareil.
          </p>
        </div>

        <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
              <AlertTriangle size={20} />
            </div>
            <p className={`text-sm font-semibold ${titleColor}`}>
              Vigilance anti-fraude
            </p>
          </div>
          <p className={`text-xs ${textColor}`}>
            eFirst ne vous demandera jamais votre code PIN ou vos mots de passe
            par e‑mail, SMS ou téléphone.
          </p>
        </div>

        <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#f0f5ff] text-[#4b6bfb] flex items-center justify-center">
              <Lock size={20} />
            </div>
            <p className={`text-sm font-semibold ${titleColor}`}>
              Données chiffrées
            </p>
          </div>
          <p className={`text-xs ${textColor}`}>
            Les échanges entre votre appareil et la banque sont sécurisés par
            des protocoles de chiffrement avancés.
          </p>
        </div>
      </div>

      {/* APPAREILS DE CONFIANCE */}
      <div className={`rounded-2xl p-5 border shadow-sm ${cardBg}`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Smartphone size={16} className="text-[#c8102e]" />
            <h3 className={`text-base font-semibold ${titleColor}`}>
              Appareils de confiance
            </h3>
          </div>
          {user && (
            <p className="text-[11px] text-gray-400">
              Utilisateur : <span className="font-medium">{user.id}</span>
            </p>
          )}
        </div>

        {trustedDevices.length === 0 ? (
          <p className={`text-sm ${textColor}`}>
            Aucun appareil de confiance enregistré pour le moment. Lors de
            votre prochaine connexion depuis un nouvel appareil, un code OTP
            sera demandé avant de l&apos;ajouter ici.
          </p>
        ) : (
          <div className="space-y-3">
            {trustedDevices.map((dev) => {
              const isCurrent = dev.isCurrentDevice;
              const dateLabel = dev.addedAt
                ? new Date(dev.addedAt).toLocaleString("fr-FR")
                : "—";

              // On tronque un peu l'id pour l'affichage
              const shortId =
                dev.deviceId.length > 20
                  ? dev.deviceId.slice(0, 8) + "…" + dev.deviceId.slice(-4)
                  : dev.deviceId;

              return (
                <div
                  key={dev.deviceId}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-black/20 px-4 py-3 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                      <Smartphone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">
                        ID appareil :{" "}
                        <span className="font-mono text-[11px]">{shortId}</span>
                      </p>
                      <p className="text-xs text-gray-500">
                        Ajouté le :{" "}
                        <span className="font-medium text-gray-800">
                          {dateLabel}
                        </span>
                      </p>
                      {isCurrent && (
                        <span className="inline-flex mt-1 items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                          Appareil actuel
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <button
                      type="button"
                      onClick={() => handleRevoke(dev.deviceId)}
                      className="text-[11px] font-medium text-[#c8102e] hover:text-[#a40d24]"
                    >
                      Révoquer cet appareil
                    </button>
                    <p className="text-[10px] text-gray-400 text-right">
                      La révocation prendra effet à la prochaine connexion
                      depuis cet appareil.
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* CONSEILS PRATIQUES */}
      <div className={`rounded-2xl p-5 border shadow-sm ${cardBg}`}>
        <div className="flex items-center gap-2 mb-3">
          <EyeOff size={16} className="text-[#c8102e]" />
          <h3 className={`text-base font-semibold ${titleColor}`}>
            Bons réflexes au quotidien
          </h3>
        </div>
        <ul className="space-y-2 text-sm">
          <li className={textColor}>
            • Changez régulièrement votre mot de passe et ne le réutilisez pas
            sur d&apos;autres sites.
          </li>
          <li className={textColor}>
            • Vérifiez toujours l&apos;adresse du site eFirst avant de saisir
            vos identifiants.
          </li>
          <li className={textColor}>
            • En cas de doute (SMS, mail suspect), contactez immédiatement le
            service client.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Security;
