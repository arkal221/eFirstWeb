// src/pages/LoanDetail.jsx
import React, { useMemo } from "react";
import {
  ArrowLeft,
  CreditCard,
  CalendarClock,
  Wallet,
  BadgeCheck,
  AlertTriangle,
  ArrowRightLeft,
  ChevronRight,
} from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";

import loansMock from "../data/loansMock.js";// Import du mock de prêts

const formatCurrency = (amount, currency) => {
  try {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: currency || "CDF",
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${amount?.toFixed(2) ?? amount} ${currency || ""}`;
  }
};

const LoanDetail = ({ darkMode = false }) => {
  const { loanId } = useParams(); 
  const navigate = useNavigate();

  const loan = useMemo(
    () => loansMock.find((l) => l.id === Number(loanId)),
    [loanId]
  );

  const bgCardBase = "rounded-2xl border shadow-sm backdrop-blur-xl";
  const bgCard = darkMode
    ? `${bgCardBase} bg-black/40 border-white/10`
    : `${bgCardBase} bg-white/80 border-gray-100`;

  const textMain = darkMode ? "text-white" : "text-gray-900";
  const textSoft = darkMode ? "text-gray-300" : "text-gray-600";
  const textMuted = darkMode ? "text-gray-400" : "text-gray-500";

  if (!loan) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          /** onClick={() => navigate("/services")} */
          className="inline-flex items-center gap-2 text-sm text-[#c8102e] hover:underline"
        >
          <ArrowLeft size={16} />
          Retour en arrière
        </button>

        <div
          className={
            bgCard +
            " flex items-center gap-3 px-4 py-3 border border-red-200 bg-red-50/80"
          }
        >
          <AlertTriangle className="text-red-500" size={20} />
          <div>
            <p className="text-sm font-semibold text-red-700">
              Crédit introuvable
            </p>
            <p className="text-xs text-red-600/90">
              Le crédit demandé n’existe pas ou n’est plus disponible.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const progress =
    loan.amount > 0
      ? Math.min(
          100,
          Math.max(
            0,
            Math.round(((loan.amount - loan.remainingAmount) / loan.amount) * 100)
          )
        )
      : 0;

  const isLate = loan.status === "En retard";
  const isClosed = loan.status === "Soldé";

  const handlePayInstalment = () => {
    // On renvoie vers ta page de virement en pré-sélectionnant un compte
    navigate("/transfers", {
      state: {
        sourceAccountId: 1, // adapte si besoin
        // les autres champs seront ignorés par ton composant Transfers,
        // mais tu pourras les exploiter plus tard si tu veux pré-remplir le motif.
        defaultReason: `Remboursement crédit ${loan.reference}`,
      },
    });
  };

  return (
    <div className="space-y-8">
      {/* HEADER + back */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#c8102e] mb-2 hover:underline"
          >
            <ArrowLeft size={14} />
            Retour en arrière
          </button>

          <h2
            className={
              "text-3xl font-bold flex items-center gap-2 " + textMain
            }
          >
            Détails du crédit
          </h2>
          <p className={"mt-1 text-sm " + textSoft}>
            Suivi complet de votre crédit : échéances, solde restant dû et
            informations clés.
          </p>
        </div>

        <div className="text-right text-xs">
          <p className={textMuted}>Référence crédit</p>
          <p className="font-mono text-sm font-semibold">{loan.reference}</p>
        </div>
      </div>

      {/* TOP CARDS : Montant, restant, statut */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={bgCard + " p-4"}>
          <p className={"text-xs " + textMuted}>Montant initial</p>
          <p className={"mt-2 text-2xl font-bold " + textMain}>
            {formatCurrency(loan.amount, loan.currency)}
          </p>
          <p className={"mt-1 text-xs " + textSoft}>
            Crédit accordé sur {loan.durationMonths} mois.
          </p>
        </div>

        <div className={bgCard + " p-4"}>
          <p className={"text-xs " + textMuted}>Solde restant dû</p>
          <p className={"mt-2 text-2xl font-bold text-amber-500"}>
            {formatCurrency(loan.remainingAmount, loan.currency)}
          </p>
          <p className={"mt-1 text-xs " + textSoft}>
            Dernier paiement le {loan.lastPaymentDate}.
          </p>
        </div>

        <div className={bgCard + " p-4 flex flex-col justify-between"}>
          <div className="flex items-center justify-between">
            <p className={"text-xs " + textMuted}>Statut du crédit</p>
            {isClosed && (
              <BadgeCheck className="text-emerald-500" size={18} />
            )}
            {isLate && <AlertTriangle className="text-amber-500" size={18} />}
          </div>

          <p
            className={
              "mt-2 inline-flex items-center gap-2 text-sm font-semibold px-3 py-1 rounded-full " +
              (isClosed
                ? "bg-emerald-50 text-emerald-700"
                : isLate
                ? "bg-amber-50 text-amber-700"
                : "bg-[#fde8ea] text-[#c8102e]")
            }
          >
            {loan.status}
          </p>

          <div className="mt-3">
            <p className={"text-[11px] uppercase tracking-wide " + textMuted}>
              Avancement du remboursement
            </p>
            <div className="mt-1 h-2 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
              <div
                className="h-2 rounded-full bg-[#c8102e]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className={"mt-1 text-xs " + textSoft}>{progress}% remboursé</p>
          </div>
        </div>
      </div>

      {/* MIDDLE : Infos crédit + prochaine échéance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Infos crédit */}
        <div className="lg:col-span-2 space-y-4">
          <div className={bgCard + " p-5"}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                  <CreditCard size={16} />
                </div>
                <div>
                  <p className={"text-sm font-semibold " + textMain}>
                    {loan.name}
                  </p>
                  <p className={"text-xs " + textMuted}>
                    Remboursement {loan.periodicity.toLowerCase()} · Taux{" "}
                    <span className="font-semibold">
                      {loan.rate.toFixed(2)}% annuel
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs mt-4">
              <div>
                <p className={textMuted + " text-[11px] uppercase mb-1"}>
                  Compte débité
                </p>
                <p className={"font-medium " + textMain}>{loan.accountDebit}</p>
              </div>
              <div>
                <p className={textMuted + " text-[11px] uppercase mb-1"}>
                  Date de début
                </p>
                <p className={"font-medium " + textMain}>{loan.startDate}</p>
              </div>
              <div>
                <p className={textMuted + " text-[11px] uppercase mb-1"}>
                  Date de fin
                </p>
                <p className={"font-medium " + textMain}>{loan.endDate}</p>
              </div>
              <div>
                <p className={textMuted + " text-[11px] uppercase mb-1"}>
                  Durée
                </p>
                <p className={"font-medium " + textMain}>
                  {loan.durationMonths} mois
                </p>
              </div>
            </div>
          </div>

          {/* Historique simplifié (mock) */}
          <div className={bgCard + " p-5"}>
            <div className="flex items-center justify-between mb-3">
              <p className={"text-sm font-semibold " + textMain}>
                Dernières échéances
              </p>
              <button className="text-xs text-[#c8102e] inline-flex items-center gap-1 hover:underline">
                Voir tout l&apos;échéancier
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {[
                {
                  label: "Échéance du 05/11/2025",
                  amount: loan.nextDueAmount,
                  status: "Payée",
                  date: loan.lastPaymentDate,
                },
                {
                  label: "Échéance du 05/10/2025",
                  amount: loan.nextDueAmount,
                  status: "Payée",
                  date: "05/10/2025",
                },
                {
                  label: "Échéance du 05/09/2025",
                  amount: loan.nextDueAmount,
                  status: "Payée",
                  date: "05/09/2025",
                },
              ].map((p, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-black/5 dark:hover:bg-white/5 transition"
                >
                  <div>
                    <p className={"font-medium " + textMain}>{p.label}</p>
                    <p className={textMuted}>Payée le {p.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-emerald-500">
                      {formatCurrency(p.amount, loan.currency)}
                    </p>
                    <p className="text-[10px] text-emerald-600 bg-emerald-50 inline-flex px-2 py-0.5 rounded-full mt-1">
                      {p.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Prochaine échéance + actions */}
        <div className="space-y-4">
          <div className={bgCard + " p-5 text-sm"}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                <CalendarClock size={18} />
              </div>
              <div>
                <p className={"font-semibold " + textMain}>
                  Prochaine échéance
                </p>
                <p className={textMuted}>
                  Préparez le paiement de votre prochaine mensualité.
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs mt-3">
              <div className="flex justify-between">
                <span className={textMuted}>Date d&apos;échéance</span>
                <span className={"font-medium " + textMain}>
                  {loan.nextDueDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className={textMuted}>Montant de l&apos;échéance</span>
                <span className="font-semibold text-amber-500">
                  {formatCurrency(loan.nextDueAmount, loan.currency)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePayInstalment}
              disabled={isClosed}
              className={
                "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition " +
                (isClosed
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#c8102e] hover:bg-[#a40d24]")
              }
            >
              <ArrowRightLeft size={16} />
              {isClosed ? "Crédit soldé" : "Payer cette échéance"}
            </button>

            {!isClosed && (
              <p className={"mt-2 text-[11px] " + textMuted}>
                Le montant sera débité de votre compte{" "}
                <span className="font-medium">{loan.accountDebit}</span>.
              </p>
            )}
          </div>

          <div className={bgCard + " p-4 text-xs flex items-start gap-3"}>
            <div className="w-8 h-8 rounded-full bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
              <Wallet size={16} />
            </div>
            <div>
              <p className={"font-semibold " + textMain}>
                Astuce gestion de budget
              </p>
              <p className={textMuted + " mt-1"}>
                Assurez-vous de disposer du solde suffisant sur votre compte
                débité au moins 24h avant la date d&apos;échéance pour éviter
                tout incident de paiement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanDetail;
