// src/components/loans/NewLoanModal.jsx
import React, { useState } from "react";
import { ArrowRight, X, CheckCircle2, Info } from "lucide-react";
import { formatCurrency } from "../../utils";

const getSuggestedRate = (loanType) => {
  switch (loanType) {
    case "Immobilier":
      return 13.5;
    case "Consommation":
      return 11.9;
    case "Scolaire":
      return 9.2;
    case "Trésorerie":
      return 14.5;
    default:
      return 12.0;
  }
};

const initialNewLoanForm = {
  loanType: "Consommation",
  currency: "CDF",
  amount: "",
  durationMonths: 24,
  purpose: "",
  employer: "",
  monthlyIncome: "",
  account: "Compte courant principal",
};

const NewLoanModal = ({ open, onClose, darkMode = false }) => {

  const [newLoanStep, setNewLoanStep] = useState(1);
  const [newLoanForm, setNewLoanForm] = useState(initialNewLoanForm);
  const [isSubmittingRequest, setIsSubmittingRequest] = useState(false);
  const [requestSuccessRef, setRequestSuccessRef] = useState(null);
  const [formError, setFormError] = useState("");

  if (!open) return null; // très important

  const handleChangeForm = (field, value) => {
    setNewLoanForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNextFromStep1 = () => {
    const amountNum = Number(newLoanForm.amount) || 0;
    const duration = Number(newLoanForm.durationMonths) || 0;

    if (!amountNum || amountNum <= 0) {
      setFormError("Veuillez saisir un montant de prêt valide.");
      return;
    }
    if (!duration || duration <= 0) {
      setFormError("Veuillez saisir une durée de remboursement valide.");
      return;
    }
    setFormError("");
    setNewLoanStep(2);
  };

  const handleNextFromStep2 = () => {
    if (!newLoanForm.employer || !newLoanForm.monthlyIncome) {
      setFormError(
        "Veuillez renseigner votre employeur et votre revenu mensuel estimé."
      );
      return;
    }
    setFormError("");
    setNewLoanStep(3);
  };

  const handleSubmitNewLoan = () => {
    if (isSubmittingRequest || requestSuccessRef) return;

    setFormError("");
    setIsSubmittingRequest(true);

    setTimeout(() => {
      setIsSubmittingRequest(false);
      const ref = "LN-" + Date.now().toString().slice(-8);
      setRequestSuccessRef(ref);
    }, 900);
  };

  const requestedAmountNum = Number(newLoanForm.amount) || 0;
  const durationRequested = Number(newLoanForm.durationMonths) || 0;
  const suggestedRate = getSuggestedRate(newLoanForm.loanType);
  const totalToRepay =
    requestedAmountNum && durationRequested
      ? requestedAmountNum * (1 + suggestedRate / 100)
      : 0;
  const estimatedMonthly =
    durationRequested && totalToRepay ? totalToRepay / durationRequested : 0;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div
        className={
          "relative w-full max-w-2xl mx-4 rounded-3xl shadow-2xl border " +
          (darkMode
            ? "bg-black/80 border-white/10"
            : "bg-white/95 border-gray-200")
        }
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 hover:bg-black/5 dark:hover:bg.white/10"
        >
          <X size={18} className={darkMode ? "text-gray-200" : "text-gray-600"} />
        </button>

        <div className="p-6 space-y-6">
          {/* HEADER MODAL */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3
                className={
                  "text-xl font-semibold " +
                  (darkMode ? "text-white" : "text-gray-900")
                }
              >
                Nouvelle demande de prêt
              </h3>
              <p className={darkMode ? "text-xs text-gray-300" : "text-xs text-gray-500"}>
                Remplissez le formulaire en quelques étapes. Votre demande sera analysée par
                un conseiller eFirst.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[11px] px-2 py-1 rounded-full bg-[#c8102e]/10 text-[#c8102e]">
              <Info size={12} />
              Simulation indicative
            </div>
          </div>

          {/* STEPPER */}
          <div className="flex items-center gap-3 text-[11px] font-medium">
            {[
              { id: 1, label: "Montant & type" },
              { id: 2, label: "Profil & revenus" },
              { id: 3, label: "Résumé & envoi" },
            ].map((step) => {
              const active = newLoanStep === step.id;
              const done = newLoanStep > step.id || requestSuccessRef;
              return (
                <div key={step.id} className="flex items-center gap-2">
                  <div
                    className={
                      "w-6 h-6 rounded-full flex items-center justify-center border text-[10px] " +
                      (done
                        ? "bg-emerald-500 text-white border-emerald-500"
                        : active
                          ? "bg-[#c8102e] text-white border-[#c8102e]"
                          : "bg-white/70 text-gray-500 border-gray-300")
                    }
                  >
                    {done ? <CheckCircle2 size={14} /> : step.id}
                  </div>
                  <span
                    className={
                      active
                        ? "text-[#c8102e]"
                        : done
                          ? "text-emerald-600"
                          : "text-gray-400 hidden sm:inline"
                    }
                  >
                    {step.label}
                  </span>
                  {step.id < 3 && (
                    <span className="hidden sm:inline text-gray-500">—</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* MESSAGE D'ERREUR */}
          {formError && !requestSuccessRef && (
            <div className="rounded-xl border border-red-200 bg-red-50/90 px-3 py-2 text-xs text-red-700">
              {formError}
            </div>
          )}

          {/* STEP 1 : MONTANT & TYPE */}
          {newLoanStep === 1 && !requestSuccessRef && (
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-gray-600 dark:text-gray-200">
                  Type de prêt souhaité
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Consommation", "Immobilier", "Scolaire", "Trésorerie"].map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleChangeForm("loanType", type)}
                        className={
                          "px-3 py-1.5 rounded-full border text-xs " +
                          (newLoanForm.loanType === type
                            ? "bg-[#c8102e] text-white border-[#c8102e]"
                            : "border-gray-300 text-gray-700 bg-white/80 hover:bg-gray-100")
                        }
                      >
                        {type}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-200 mb-1">
                    Montant souhaité
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 text-xs">
                      {newLoanForm.currency}
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="w-full rounded-lg border border-gray-300 bg-white/90 pl-10 pr-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                      value={newLoanForm.amount}
                      onChange={(e) =>
                        handleChangeForm("amount", e.target.value)
                      }
                      placeholder="Ex : 5 000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-200 mb-1">
                    Devise
                  </label>
                  <select
                    className="w-full rounded-lg border border-gray-300 bg-white/90 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                    value={newLoanForm.currency}
                    onChange={(e) =>
                      handleChangeForm("currency", e.target.value)
                    }
                  >
                    <option value="CDF">CDF</option>
                    <option value="USD">USD</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-200 mb-1">
                    Durée de remboursement (en mois)
                  </label>
                  <input
                    type="number"
                    min="6"
                    max="240"
                    className="w-full rounded-lg border border-gray-300 bg-white/90 px-3 py-2 text-sm text-gray-800 focus:outline.none focus:ring-2 focus:ring-[#c8102e]/60"
                    value={newLoanForm.durationMonths}
                    onChange={(e) =>
                      handleChangeForm("durationMonths", e.target.value)
                    }
                  />
                  <p className="mt-1 text-[11px] text-gray-400">
                    Exemple : 12, 24, 36, 60 mois…
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-200 mb-1">
                    Compte à créditer
                  </label>
                  <select
                    className="w-full rounded-lg border border-gray-300 bg-white/90 px-3 py-2 text-sm text-gray-800 focus:outline.none focus:ring-2 focus:ring-[#c8102e]/60"
                    value={newLoanForm.account}
                    onChange={(e) =>
                      handleChangeForm("account", e.target.value)
                    }
                  >
                    <option>Compte courant principal</option>
                    <option>Compte épargne projet</option>
                    <option>Compte salaire</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-200 mb-1">
                  Objet / motif du prêt
                </label>
                <textarea
                  rows={2}
                  className="w-full rounded-lg border border-gray-300 bg-white/90 px-3 py-2 text-sm text-gray-800 focus:outline.none focus:ring-2 focus:ring-[#c8102e]/60"
                  value={newLoanForm.purpose}
                  onChange={(e) => handleChangeForm("purpose", e.target.value)}
                  placeholder="Ex : achat véhicule, rénovation maison, frais scolaires..."
                />
              </div>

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
                  onClick={handleNextFromStep1}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a40d24]"
                >
                  Continuer
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 : PROFIL & REVENUS */}
          {newLoanStep === 2 && !requestSuccessRef && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-200 mb-1">
                    Employeur / Activité
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-gray-300 bg-white/90 px-3 py-2 text-sm text-gray-800 focus:outline.none focus:ring-2 focus:ring-[#c8102e]/60"
                    value={newLoanForm.employer}
                    onChange={(e) =>
                      handleChangeForm("employer", e.target.value)
                    }
                    placeholder="Ex : Société ABC, indépendant..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-200 mb-1">
                    Revenu mensuel net estimé
                  </label>
                  <input
                    type="number"
                    min="0"
                    className="w-full rounded-lg border border-gray-300 bg-white/90 px-3 py-2 text-sm text-gray-800 focus:outline.none focus:ring-2 focus:ring-[#c8102e]/60"
                    value={newLoanForm.monthlyIncome}
                    onChange={(e) =>
                      handleChangeForm("monthlyIncome", e.target.value)
                    }
                    placeholder="Ex : 1 500"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-[#c8102e]/5 border border-[#c8102e]/20 px-3 py-2 text-[11px] text-[#c8102e] flex items-start gap-2">
                <Info size={13} className="mt-0.5" />
                <p>
                  Les informations fournies permettent à la banque d&apos;évaluer votre
                  capacité de remboursement. Elles peuvent être vérifiées par un conseiller.
                </p>
              </div>

              <div className="flex justify-between gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setFormError("");
                    setNewLoanStep(1);
                  }}
                  className="text-xs font-medium text-gray-500 hover:text-gray-800"
                >
                  Retour
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-xs font-medium text-gray-500 hover:text-gray-800"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={handleNextFromStep2}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a40d24]"
                  >
                    Continuer
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 : RÉSUMÉ & ENVOI */}
          {newLoanStep === 3 && !requestSuccessRef && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-gray-200 bg-white/90 px-4 py-3 text-xs text-gray-800">
                <p className="text-[11px] font-semibold text-gray-500 uppercase mb-2">
                  Récapitulatif de votre demande
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <p className="text-gray-500">Type de prêt</p>
                    <p className="font-semibold">{newLoanForm.loanType}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Montant demandé</p>
                    <p className="font-semibold">
                      {requestedAmountNum
                        ? formatCurrency(
                          requestedAmountNum,
                          newLoanForm.currency
                        )
                        : "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Durée estimée</p>
                    <p className="font-semibold">
                      {durationRequested || "—"} mois
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Compte à créditer</p>
                    <p className="font-semibold">{newLoanForm.account}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Taux indicatif</p>
                    <p className="font-semibold">{suggestedRate.toFixed(2)}% / an</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Revenu mensuel net</p>
                    <p className="font-semibold">
                      {newLoanForm.monthlyIncome
                        ? `${newLoanForm.monthlyIncome} ${newLoanForm.currency}`
                        : "—"}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <p className="text-gray-500 text-[11px] uppercase">
                      Mensualité estimée
                    </p>
                    <p className="text-base font-bold text-[#c8102e]">
                      {estimatedMonthly
                        ? formatCurrency(
                          estimatedMonthly,
                          newLoanForm.currency
                        )
                        : "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-[11px] uppercase">
                      Total estimé à rembourser
                    </p>
                    <p className="text-base font-semibold">
                      {totalToRepay
                        ? formatCurrency(totalToRepay, newLoanForm.currency)
                        : "—"}
                    </p>
                  </div>
                </div>

                <p className="mt-2 text-[11px] text-gray-500">
                  Ces montants sont donnés à titre indicatif et peuvent varier en fonction
                  de l&apos;analyse finale du dossier.
                </p>
              </div>

              <div className="flex justify-between gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setFormError("");
                    setNewLoanStep(2);
                  }}
                  className="text-xs font-medium text-gray-500 hover:text-gray-800"
                >
                  Retour
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-xs font-medium text-gray-500 hover:text-gray-800"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmitNewLoan}
                    disabled={isSubmittingRequest}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a40d24] disabled:opacity-70"
                  >
                    {isSubmittingRequest
                      ? "Envoi en cours..."
                      : "Envoyer la demande"}
                    {!isSubmittingRequest && <ArrowRight size={14} />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ÉTAT SUCCÈS NOUVEAU PRÊT */}
          {requestSuccessRef && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items.center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-emerald-700">
                    Demande envoyée avec succès
                  </p>
                  <p className="text-xs text-gray-600">
                    Votre demande de prêt a été transmise. Un conseiller eFirst vous
                    contactera pour finaliser l&apos;étude de votre dossier.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white/90 px-4 py-3 text-xs text-gray-800">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-500">Référence de la demande</span>
                  <span className="font-mono font-semibold text-gray-900">
                    {requestSuccessRef}
                  </span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Type de prêt</span>
                  <span className="font-medium">{newLoanForm.loanType}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Montant demandé</span>
                  <span className="font-medium">
                    {requestedAmountNum
                      ? formatCurrency(
                        requestedAmountNum,
                        newLoanForm.currency
                      )
                      : "—"}
                  </span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Durée souhaitée</span>
                  <span className="font-medium">
                    {durationRequested || "—"} mois
                  </span>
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
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a40d24]"
                >
                  Retour aux prêts
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewLoanModal;
