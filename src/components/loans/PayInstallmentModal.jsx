// src/components/loans/PayInstallmentModal.jsx
import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Calendar } from "lucide-react";

const PayInstallmentModal = ({
  open,
  onClose,
  loan,
  darkMode = false,
  formatCurrency,
}) => {
  const [payAmount, setPayAmount] = useState("");
  const [payAccount, setPayAccount] = useState("Compte courant principal");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successRef, setSuccessRef] = useState(null);
  const [error, setError] = useState("");

  // Reset modal state when open changes
  useEffect(() => {
    if (open && loan) {
      setPayAmount(loan.nextDueAmount || "");
      setPayAccount("Compte courant principal");
      setIsSubmitting(false);
      setSuccessRef(null);
      setError("");
    }
  }, [open, loan]);

  if (!open || !loan) return null;

  const handleConfirm = () => {
    const amountNum = Number(payAmount);

    if (!amountNum || amountNum <= 0) {
      setError("Veuillez saisir un montant valide.");
      return;
    }

    if (amountNum > loan.remaining) {
      setError("Le montant dépasse le solde restant dû.");
      return;
    }

    if (loan.nextDueAmount && amountNum > loan.nextDueAmount * 1.5) {
      setError(
        "Le montant saisi est trop élevé par rapport à l’échéance prévue."
      );
      return;
    }

    setError("");
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const ref = "PM-" + Date.now().toString().slice(-6);
      setSuccessRef(ref);
    }, 800);
  };

  const effectiveRemaining =
    loan.remaining - (Number(payAmount) || 0) > 0
      ? loan.remaining - (Number(payAmount) || 0)
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div
        className={
          "relative w-full max-w-md mx-4 rounded-3xl shadow-2xl border " +
          (darkMode
            ? "bg-black/85 border-white/10"
            : "bg-white/95 border-gray-200")
        }
      >
        {/* CLOSE BTN */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 hover:bg-black/5 dark:hover:bg-white/10"
        >
          <X size={18} className={darkMode ? "text-gray-200" : "text-gray-600"} />
        </button>

        <div className="p-6 space-y-5">
          {/* HEADER */}
          <div>
            <h3
              className={
                "text-lg font-semibold " +
                (darkMode ? "text-white" : "text-gray-900")
              }
            >
              Payer une échéance
            </h3>
            <p className={darkMode ? "text-xs text-gray-300" : "text-xs text-gray-500"}>
              Règlement d'échéance du prêt <span className="font-semibold">{loan.name}</span>.
            </p>
          </div>

          {/* ERROR */}
          {error && !successRef && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          {/* SUCCESS STATE */}
          {successRef ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-emerald-700">
                    Paiement effectué avec succès
                  </p>
                  <p className="text-xs text-gray-600">
                    Votre règlement a été pris en compte.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white/90 px-4 py-3 text-xs text-gray-800">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Référence</span>
                  <span className="font-mono font-semibold text-gray-900">
                    {successRef}
                  </span>
                </div>

                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Montant payé</span>
                  <span className="font-medium">
                    {formatCurrency(Number(payAmount), loan.currency)}
                  </span>
                </div>

                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Compte débité</span>
                  <span className="font-medium">{payAccount}</span>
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
              {/* LOAN SUMMARY */}
              <div className="rounded-2xl border border-gray-200 bg-white/90 px-4 py-3 text-xs text-gray-800">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Prochaine échéance</span>
                  <span className="font-medium flex items-center gap-1">
                    <Calendar size={12} />
                    {loan.nextDueDate || "—"}
                  </span>
                </div>

                <div className="flex justify-between mb-1">
                  <span className="text-gray-500">Montant prévu</span>
                  <span className="font-semibold">
                    {loan.nextDueAmount
                      ? formatCurrency(loan.nextDueAmount, loan.currency)
                      : "—"}
                  </span>
                </div>

                <div className="flex justify-between pt-1 mt-1 border-t border-gray-200">
                  <span className="text-gray-500">Restant dû</span>
                  <span className="font-semibold">
                    {formatCurrency(loan.remaining, loan.currency)}
                  </span>
                </div>
              </div>

              {/* FORM */}
              <div className="space-y-3 text-sm">
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-200 mb-1">
                    Montant à payer
                  </label>
                  <input
                    type="number"
                    value={payAmount}
                    min="0"
                    step="0.01"
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 bg-white/90 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-200 mb-1">
                    Compte à débiter
                  </label>
                  <select
                    value={payAccount}
                    onChange={(e) => setPayAccount(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 bg-white/90 text-sm"
                  >
                    <option>Compte courant principal</option>
                    <option>Compte épargne projet</option>
                    <option>Compte salaire</option>
                  </select>
                </div>

                {/* NEW REMAINING */}
                <div className="rounded-2xl border border-gray-200 bg-white/90 px-4 py-3 text-xs text-gray-800">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-500">Nouveau restant dû (estimé)</span>
                    <span className="font-semibold">
                      {formatCurrency(effectiveRemaining, loan.currency)}
                    </span>
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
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
                  onClick={handleConfirm}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-[#c8102e] text-white px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  {isSubmitting ? "Paiement..." : "Confirmer"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PayInstallmentModal;
