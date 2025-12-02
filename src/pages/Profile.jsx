// src/pages/Profile.jsx
import React, { useState } from "react";
import UpdateProfileModal from "./UpdateProfileModal";

import {
  User,
  Mail,
  Phone,
  IdCard,
  Shield,
  Bell,
  Lock,
  Globe2,
  ArrowRight,
  CheckCircle2,
  Edit3,
} from "lucide-react";

const mockProfile = {
  fullName: "Arnold KALUNDA",
  customerId: "CIF-00124589",
  email: "arnold.kalunda@gmail.com",
  phone: "+243 897 087 497",
  segment: "Client Premium",
  since: "Depuis 2022",
  kycStatus: "Complet",
  kycLevel: "Standard",
  lastLogin: "Aujourd'hui à 09:42",
  lastLoginChannel: "App mobile eFirst",
  language: "Français",
  country: "RDC",
  city: "Kinshasa",
};

const Profile = ({ darkMode = false }) => {

  const [showUpdateProfileModal, setShowUpdateProfileModal] = useState(false);

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textMuted = darkMode ? "text-gray-300" : "text-gray-600";
  const cardBase =
    "rounded-2xl border shadow-sm bg-white/80 dark:bg-black/40 dark:border-white/10";

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className={`text-3xl font-bold ${titleColor}`}>Mon profil</h2>
          <p className={`mt-1 text-sm ${textMuted}`}>
            Consultez et mettez à jour vos informations personnelles, vos
            préférences et vos paramètres de sécurité.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowUpdateProfileModal(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#a40d24]"
        >
          Mettre à jour mes infos
          <Edit3 size={16} />
        </button>
      </div>

      {/* INFOS PRINCIPALES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Carte identité */}
        <div className={`${cardBase} p-5 lg:col-span-2`}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#c8102e]/10 text-[#c8102e] flex items-center justify-center">
              <User size={26} />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className={`text-lg font-semibold ${titleColor}`}>
                  {mockProfile.fullName}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                  <CheckCircle2 size={13} />
                  Profil vérifié
                </span>
              </div>
              <p className={`text-xs mt-1 ${textMuted}`}>
                {mockProfile.segment} · {mockProfile.since}
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <IdCard size={16} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Identifiant client
                    </p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {mockProfile.customerId}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      E-mail
                    </p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {mockProfile.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Téléphone
                    </p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {mockProfile.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Globe2 size={16} className="text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Localisation
                    </p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {mockProfile.city}, {mockProfile.country}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Connexions récentes */}
        <div className={`${cardBase} p-5`}>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Dernière connexion
          </p>
          <p className={`mt-2 text-sm font-medium ${titleColor}`}>
            {mockProfile.lastLogin}
          </p>
          <p className={`mt-1 text-xs ${textMuted}`}>
            Canal : {mockProfile.lastLoginChannel}
          </p>
          <div className="mt-4 text-xs">
            <p className="text-gray-500 dark:text-gray-400">
              Pour sécuriser votre accès, évitez de partager vos identifiants et
              activez les notifications de connexion.
            </p>
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-[#c8102e] hover:text-[#a40d24]"
            >
              Voir l&apos;historique des connexions
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* KYC + sécurité + préférences */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Statut KYC */}
        <div className={`${cardBase} p-5`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Shield size={18} className="text-[#c8102e]" />
              <p className={`text-sm font-semibold ${titleColor}`}>
                Statut de votre dossier
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
              {mockProfile.kycStatus}
            </span>
          </div>

          {/* MODAL DE MISE À JOUR PROFIL */}
          <UpdateProfileModal
            open={showUpdateProfileModal}
            onClose={() => setShowUpdateProfileModal(false)}
            darkMode={darkMode}
            initialValues={mockProfile} // tu peux retirer ou adapter
          />

          <p className={`text-xs ${textMuted}`}>
            Niveau KYC :{" "}
            <span className="font-medium">{mockProfile.kycLevel}</span>
          </p>
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            Vos informations sont à jour. Vous pouvez augmenter votre plafond en
            complétant davantage votre profil (justificatifs de domicile,
            revenus, etc.).
          </p>

          <button
            type="button"
            className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-[#c8102e] hover:text-[#a40d24]"
          >
            Mettre à jour mes documents
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Préférences notification */}
        <div className={`${cardBase} p-5`}>
          <div className="flex items-center gap-2 mb-3">
            <Bell size={18} className="text-[#c8102e]" />
            <p className={`text-sm font-semibold ${titleColor}`}>
              Notifications & communication
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-100">
                  Alertes de sécurité
                </p>
                <p className={textMuted}>
                  Connexions, tentatives suspectes, modifications sensibles.
                </p>
              </div>
              <span className="inline-flex items-center justify-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                Activées
              </span>
            </div>

            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-100">
                  Notifications comptes
                </p>
                <p className={textMuted}>
                  Crédit / débit, solde bas, échéances de prêts.
                </p>
              </div>
              <span className="inline-flex items-center justify-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                Activées
              </span>
            </div>

            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-100">
                  Infos & offres
                </p>
                <p className={textMuted}>
                  Nouveaux produits, offres spéciales, conseils.
                </p>
              </div>
              <span className="inline-flex items-center justify-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                Limité
              </span>
            </div>
          </div>
        </div>

        {/* Sécurité */}
        <div className={`${cardBase} p-5`}>
          <div className="flex items-center gap-2 mb-3">
            <Lock size={18} className="text-[#c8102e]" />
            <p className={`text-sm font-semibold ${titleColor}`}>
              Sécurité du compte
            </p>
          </div>

          <ul className="space-y-2 text-xs">
            <li className="flex items-center justify-between gap-2">
              <span className="text-gray-600 dark:text-gray-300">
                Authentification forte
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                Active
              </span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span className="text-gray-600 dark:text-gray-300">
                Code PIN / Mot de passe
              </span>
              <button className="text-[11px] font-medium text-[#c8102e] hover:text-[#a40d24]">
                Modifier
              </button>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span className="text-gray-600 dark:text-gray-300">
                Appareils reconnus
              </span>
              <button className="text-[11px] font-medium text-[#c8102e] hover:text-[#a40d24]">
                Gérer
              </button>
            </li>
          </ul>

          <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">
            Pour toute suspicion de fraude, contactez immédiatement le service
            client eFirst.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
