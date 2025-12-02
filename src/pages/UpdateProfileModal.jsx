// src/components/profile/UpdateProfileModal.jsx
import React, { useState, useEffect } from "react";
import {
  X,
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  IdCard,
  CheckCircle2,
  Info,
} from "lucide-react";

const defaultProfile = {
  firstName: "Arnold",
  lastName: "KALUNDA",
  email: "arnold@example.com",
  phone: "+243 970 000 000",
  address: "Kinshasa, RDC",
  profession: "Développeur front-end",
  idNumber: "AB1234567",
};

const UpdateProfileModal = ({
  open,
  onClose,
  darkMode = false,
  initialValues,
}) => {
  // ⚠️ Hooks toujours en haut, jamais dans un if
  const [formValues, setFormValues] = useState(defaultProfile);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successRef, setSuccessRef] = useState(null);
  const [error, setError] = useState("");

  // Quand le modal s’ouvre, on injecte les valeurs initiales (si fournies)
  useEffect(() => {
    if (open) {
      setFormValues(initialValues || defaultProfile);
      setIsSubmitting(false);
      setSuccessRef(null);
      setError("");
    }
  }, [open, initialValues]);

  if (!open) return null;

  const handleChange = (field, value) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    // validations simples
    if (!formValues.firstName || !formValues.lastName) {
      setError("Veuillez renseigner votre nom et prénom.");
      return;
    }
    if (!formValues.email) {
      setError("Veuillez renseigner votre adresse e-mail.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    // simulation d’appel API
    setTimeout(() => {
      setIsSubmitting(false);
      const ref = "PRF-" + Date.now().toString().slice(-6);
      setSuccessRef(ref);
      // ici, dans une vraie app, tu pousserais les données au backend
    }, 900);
  };

  const containerClasses =
    "relative w-full max-w-xl mx-4 rounded-3xl shadow-2xl border " +
    (darkMode
      ? "bg-black/85 border-white/10"
      : "bg-white/95 border-gray-200");

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textMuted = darkMode ? "text-gray-300" : "text-gray-600";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className={containerClasses}>
        {/* Bouton fermer */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 hover:bg-black/5 dark:hover:bg-white/10"
        >
          <X size={18} className={darkMode ? "text-gray-200" : "text-gray-600"} />
        </button>

        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className={`text-xl font-semibold ${titleColor}`}>
                Mettre à jour mes informations
              </h3>
              <p className={`text-xs ${textMuted}`}>
                Modifiez vos coordonnées personnelles. Ces informations seront
                utilisées pour sécuriser votre compte et faciliter le contact avec eFirst.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[11px] px-2 py-1 rounded-full bg-[#c8102e]/10 text-[#c8102e]">
              <Info size={12} />
              Profil client
            </div>
          </div>

          {/* Message d’erreur */}
          {error && !successRef && (
            <div className="rounded-xl border border-red-200 bg-red-50/90 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          {/* ÉTAT SUCCÈS */}
          {successRef ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-emerald-700">
                    Profil mis à jour
                  </p>
                  <p className="text-xs text-gray-600">
                    Vos informations ont été enregistrées. Merci de les maintenir à jour.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white/90 px-4 py-3 text-xs text-gray-800">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Référence de mise à jour</span>
                  <span className="font-mono font-semibold text-gray-900">
                    {successRef}
                  </span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Nom complet</span>
                  <span className="font-medium">
                    {formValues.firstName} {formValues.lastName}
                  </span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">E-mail</span>
                  <span className="font-medium">{formValues.email}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Téléphone</span>
                  <span className="font-medium">{formValues.phone}</span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-medium text-gray-500 hover:text-gray-800"
                >
                  Fermer
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Formulaire */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Prénom
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                      <User size={14} />
                    </span>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-gray-300 bg-white/90 px-8 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                      value={formValues.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      placeholder="Votre prénom"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Nom
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-gray-300 bg-white/90 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                    value={formValues.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    E-mail
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                      <Mail size={14} />
                    </span>
                    <input
                      type="email"
                      className="w-full rounded-lg border border-gray-300 bg-white/90 px-8 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                      value={formValues.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="exemple@domaine.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Téléphone
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                      <Phone size={14} />
                    </span>
                    <input
                      type="tel"
                      className="w-full rounded-lg border border-gray-300 bg-white/90 px-8 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                      value={formValues.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="+243 ..."
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Adresse
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-start pt-2 text-gray-400">
                      <MapPin size={14} />
                    </span>
                    <textarea
                      rows={2}
                      className="w-full rounded-lg border border-gray-300 bg-white/90 px-8 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                      value={formValues.address}
                      onChange={(e) => handleChange("address", e.target.value)}
                      placeholder="Ex : Quartier, Avenue, Ville, Pays"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Profession
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                      <Briefcase size={14} />
                    </span>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-gray-300 bg-white/90 px-8 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                      value={formValues.profession}
                      onChange={(e) => handleChange("profession", e.target.value)}
                      placeholder="Ex : Comptable, Entrepreneur..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Numéro de pièce d&apos;identité
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                      <IdCard size={14} />
                    </span>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-gray-300 bg-white/90 px-8 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                      value={formValues.idNumber}
                      onChange={(e) => handleChange("idNumber", e.target.value)}
                      placeholder="Ex : Numéro CNI / Passeport"
                    />
                  </div>
                </div>
              </div>

              {/* Boutons */}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-medium text-gray-500 hover:text-gray-800"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a40d24] disabled:opacity-70"
                >
                  {isSubmitting ? "Enregistrement..." : "Enregistrer les modifications"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpdateProfileModal;
