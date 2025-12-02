// src/pages/Loans.jsx
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import NewLoanModal from "../components/loans/NewLoanModal";
import PayInstallmentModal from "../components/loans/PayInstallmentModal";
import { formatCurrency } from "../utils";

import {
    ArrowRight,
    ArrowUpRight,
    ArrowDownRight,
    Calendar,
    FileText,
    TrendingUp,
    ArrowLeft,
} from "lucide-react";
import slantedGradient from "../assets/slanted-gradient.svg";

const loansMock = [
    {
        id: 1,
        name: "Prêt auto",
        type: "Consommation",
        currency: "USD",
        amountInitial: 12000,
        remaining: 8200,
        rate: 9.5,
        durationMonths: 36,
        nextDueDate: "2025-12-05",
        nextDueAmount: 350,
        status: "EN_COURS", // EN_COURS | EN_RETARD | TERMINE
        startDate: "2024-09-10",
    },
    {
        id: 2,
        name: "Crédit habitat",
        type: "Immobilier",
        currency: "CDF",
        amountInitial: 180000000,
        remaining: 150000000,
        rate: 13.2,
        durationMonths: 120,
        nextDueDate: "2025-12-01",
        nextDueAmount: 2500000,
        status: "EN_COURS",
        startDate: "2023-03-01",
    },
    {
        id: 3,
        name: "Prêt scolaire",
        type: "Scolaire",
        currency: "USD",
        amountInitial: 3000,
        remaining: 900,
        rate: 7.8,
        durationMonths: 18,
        nextDueDate: "2025-11-28",
        nextDueAmount: 210,
        status: "EN_RETARD",
        startDate: "2025-02-15",
    },
    {
        id: 4,
        name: "Crédit de trésorerie",
        type: "Trésorerie",
        currency: "CDF",
        amountInitial: 50000000,
        remaining: 0,
        rate: 15.0,
        durationMonths: 12,
        nextDueDate: null,
        nextDueAmount: 0,
        status: "TERMINE",
        startDate: "2024-01-01",
    },
];

const Loans = ({ darkMode = false }) => {
    const navigate = useNavigate();

    const titleColor = darkMode ? "text-white" : "text-gray-900";
    const textColor = darkMode ? "text-gray-300" : "text-gray-600";

    const {
        totalInitial,
        totalRemaining,
        monthlyDueTotal,
        activeCount,
        lateCount,
    } = useMemo(() => {
        let totalInitial = 0;
        let totalRemaining = 0;
        let monthlyDueTotal = 0;
        let activeCount = 0;
        let lateCount = 0;

        loansMock.forEach((loan) => {
            totalInitial += loan.amountInitial;
            totalRemaining += loan.remaining;
            if (loan.status === "EN_COURS" || loan.status === "EN_RETARD") {
                monthlyDueTotal += loan.nextDueAmount || 0;
                activeCount += 1;
            }
            if (loan.status === "EN_RETARD") lateCount += 1;
        });

        return { totalInitial, totalRemaining, monthlyDueTotal, activeCount, lateCount };
    }, []);

    const cardBase =
        "relative rounded-3xl overflow-hidden shadow-xl border backdrop-blur-xl transform transition hover:-translate-y-1 hover:shadow-2xl";

    const cardBg = darkMode
        ? "bg-black/40 border-white/10"
        : "bg-white/70 border-gray-200/80";

    // --- ÉTATS MODAL NOUVEAU PRÊT ---
    const [showNewLoanModal, setShowNewLoanModal] = useState(false);

    const openNewLoanModal = () => setShowNewLoanModal(true);
    const closeNewLoanModal = () => setShowNewLoanModal(false);


    // --- ÉTATS MODAL PAYER UNE ÉCHÉANCE ---
    const [showPayInstallmentModal, setShowPayInstallmentModal] = useState(false);
    const [selectedLoanForPayment, setSelectedLoanForPayment] = useState(null);

    const openPayInstallmentModal = (loan) => {
        if (!loan || loan.status === "TERMINE") return;
        setSelectedLoanForPayment(loan);
        setShowPayInstallmentModal(true);
    };

    const closePayInstallmentModal = () => {
        setShowPayInstallmentModal(false);
        setSelectedLoanForPayment(null);
    };

    return (
        <div className="space-y-8">
            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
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
                            <h2 className={`text-3xl font-bold ${titleColor}`}>Prêts & crédits</h2>
                            <p className={`mt-1 text-sm ${textColor}`}>
                                Suivi de vos crédits en cours, prochaines échéances et situation globale.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        onClick={openNewLoanModal}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#a40d24]"
                    >
                        Demander un nouveau prêt
                        <ArrowRight size={16} />
                    </button>
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-white dark:bg-black/30 dark:text-gray-200 dark:border-white/10 dark:hover:bg-black/50"
                    >
                        <FileText size={16} />
                        Voir les contrats
                    </button>
                </div>
            </div>

            {/* SUMMARY CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-white/10 p-4 shadow-sm">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Montant total emprunté
                    </p>
                    <p className={`mt-2 text-2xl font-bold ${titleColor}`}>
                        {formatCurrency(totalInitial, "USD")}
                    </p>
                    <p className="mt-1 text-[11px] text-gray-400 dark:text-gray-500">
                        Tous prêts confondus (USD / CDF)
                    </p>
                </div>
                <div className="rounded-2xl bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-white/10 p-4 shadow-sm">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Solde restant dû
                    </p>
                    <p className="mt-2 text-2xl font-bold text-[#c8102e]">
                        {formatCurrency(totalRemaining, "USD")}
                    </p>
                    <p className="mt-1 text-[11px] text-gray-400 dark:text-gray-500">
                        Capital restant à rembourser
                    </p>
                </div>
                <div className="rounded-2xl bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-white/10 p-4 shadow-sm">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Mensualités à venir
                    </p>
                    <p className={`mt-2 text-2xl font-bold ${titleColor}`}>
                        {formatCurrency(monthlyDueTotal, "USD")}
                    </p>
                    <p className="mt-1 text-[11px] text-gray-400 dark:text-gray-500">
                        Somme des prochaines échéances
                    </p>
                </div>
                <div className="rounded-2xl bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-white/10 p-4 shadow-sm">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Prêts actifs / en retard
                    </p>
                    <p className={`mt-2 text-2xl font-bold ${titleColor}`}>
                        {activeCount}
                        {lateCount > 0 && (
                            <span className="ml-2 text-sm font-semibold text-amber-600">
                                ({lateCount} en retard)
                            </span>
                        )}
                    </p>
                    <p className="mt-1 text-[11px] text-gray-400 dark:text-gray-500">
                        Prêts en cours de remboursement
                    </p>
                </div>
            </div>

            {/* HORIZONTAL LOAN CARDS */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-semibold ${titleColor}`}>Mes prêts</h3>
                    <span className={`text-xs ${textColor}`}>
                        Faites défiler horizontalement pour parcourir vos crédits.
                    </span>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-2 -mx-2 px-2">
                    {loansMock.map((loan) => {
                        const progress =
                            loan.amountInitial > 0
                                ? Math.min(
                                    1,
                                    Math.max(
                                        0,
                                        (loan.amountInitial - loan.remaining) / loan.amountInitial
                                    )
                                )
                                : 0;

                        const progressPct = Math.round(progress * 100);

                        const isLate = loan.status === "EN_RETARD";
                        const isFinished = loan.status === "TERMINE";

                        const statusChip = isFinished ? (
                            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                                Terminé
                            </span>
                        ) : isLate ? (
                            <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                                Échéance en retard
                            </span>
                        ) : (
                            <span className="inline-flex items-center rounded-full bg-[#c8102e]/10 px-2 py-0.5 text-[10px] font-medium text-[#c8102e]">
                                En cours
                            </span>
                        );

                        return (
                            <div
                                key={loan.id}
                                className={`${cardBase} ${cardBg} min-w-[280px] max-w-xs`}
                            >
                                {/* Slanted gradient */}
                                <div
                                    className="absolute inset-0 opacity-60 mix-blend-screen"
                                    style={{
                                        backgroundImage: `url(${slantedGradient})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                    }}
                                />
                                {/* Color overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#c8102e]/80 via-black/40 to-black/70" />

                                <div className="relative p-4 text-white flex flex-col h-full">
                                    <div className="flex items-center justify-between mb-2">
                                        <div>
                                            <p className="text-xs uppercase tracking-wide opacity-80">
                                                {loan.type}
                                            </p>
                                            <p className="text-base font-semibold flex items-center gap-2">
                                                {loan.name}
                                                {statusChip}
                                            </p>
                                        </div>
                                        <TrendingUp size={18} className="opacity-80" />
                                    </div>

                                    <div className="mt-3 flex items-end justify-between gap-4">
                                        <div>
                                            <p className="text-[11px] uppercase opacity-80">
                                                Montant initial
                                            </p>
                                            <p className="text-lg font-bold">
                                                {formatCurrency(loan.amountInitial, loan.currency)}
                                            </p>
                                            <p className="mt-1 text-[11px] opacity-80">
                                                Taux {loan.rate.toFixed(2)}% • {loan.durationMonths} mois
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[11px] uppercase opacity-80">Restant dû</p>
                                            <p className="text-base font-semibold">
                                                {formatCurrency(loan.remaining, loan.currency)}
                                            </p>
                                            <p className="mt-1 text-[11px] opacity-80">
                                                {progressPct}% remboursé
                                            </p>
                                        </div>
                                    </div>

                                    {/* Progress bar */}
                                    <div className="mt-4">
                                        <div className="flex justify-between text-[11px] opacity-80 mb-1">
                                            <span>Progression du remboursement</span>
                                            <span>{progressPct}%</span>
                                        </div>
                                        <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                                            <div
                                                className="h-full bg-white"
                                                style={{ width: `${progressPct}%` }}
                                            />
                                        </div>
                                    </div>

                                    {/* Next due */}
                                    <div className="mt-4 flex items-center justify-between text-xs">
                                        <div className="flex items-center gap-2 opacity-90">
                                            <Calendar size={14} />
                                            <div>
                                                <p className="text-[11px] uppercase">Prochaine échéance</p>
                                                <p className="text-[12px] font-medium">
                                                    {loan.nextDueDate ? loan.nextDueDate : "Aucune"}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[11px] uppercase opacity-80">
                                                Montant échéance
                                            </p>
                                            <p className="text-[13px] font-semibold">
                                                {loan.nextDueAmount
                                                    ? formatCurrency(loan.nextDueAmount, loan.currency)
                                                    : "--"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="mt-4 flex items-center justify-between text-xs">
                                        <button
                                            type="button"
                                            disabled={isFinished}
                                            onClick={() => !isFinished && openPayInstallmentModal(loan)}
                                            className={
                                                "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium " +
                                                (isFinished
                                                    ? "bg-white/10 text.white/50 cursor-default"
                                                    : "bg-white text-[#c8102e] hover:bg-[#ffe5ea]")
                                            }
                                        >
                                            {isFinished ? (
                                                <>
                                                    <ArrowDownRight size={13} /> Prêt clôturé
                                                </>
                                            ) : (
                                                <>
                                                    <ArrowUpRight size={13} /> Payer une échéance
                                                </>
                                            )}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => navigate(`/services/loans/${loan.id}`)}
                                            className="inline-flex items-center gap-1 text-[11px] font-medium text-white/90 hover:text-white"
                                        >
                                            Voir les détails
                                            <ArrowRight size={13} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* SIMPLE LIST / TABLE VIEW (résumé) */}
            <div
                className={
                    "rounded-2xl p-5 shadow-sm border " +
                    (darkMode
                        ? "bg-black/30 border-white/10"
                        : "bg-white/80 border-gray-200")
                }
            >
                <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-lg font-semibold ${titleColor}`}>Vue synthétique</h3>
                    <span className={`text-xs ${textColor}`}>
                        Liste détaillée de vos prêts.
                    </span>
                </div>

                <div className="space-y-3">
                    {loansMock.map((loan) => {
                        const isLate = loan.status === "EN_RETARD";
                        const isFinished = loan.status === "TERMINE";
                        const isCredit = false; // juste pour jouer avec les couleurs des icônes
                        const Icon = isCredit ? ArrowUpRight : ArrowDownRight;

                        return (
                            <div
                                key={loan.id}
                                className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-black/20 px-4 py-3"
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={
                                            "w-10 h-10 rounded-xl flex items-center justify-center " +
                                            (isLate
                                                ? "bg-amber-50 text-amber-700"
                                                : isFinished
                                                    ? "bg-emerald-50 text-emerald-600"
                                                    : "bg-[#c8102e]/10 text-[#c8102e]")
                                        }
                                    >
                                        <Icon size={18} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                            {loan.name}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {loan.type} • Montant initial :{" "}
                                            {formatCurrency(loan.amountInitial, loan.currency)}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-0.5">
                                            Restant dû : {formatCurrency(loan.remaining, loan.currency)} •
                                            Prochaine échéance :{" "}
                                            {loan.nextDueDate ? loan.nextDueDate : "—"}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right text-xs">
                                    <p className="text-gray-500 dark:text-gray-400">
                                        Taux {loan.rate.toFixed(2)}% • {loan.durationMonths} mois
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => navigate(`/services/loans/${loan.id}`)}
                                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#c8102e] hover:text-[#a40d24]"
                                    >
                                        Détails
                                        <ArrowRight size={13} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}

                    {loansMock.length === 0 && (
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                            Aucun prêt enregistré pour le moment.
                        </div>
                    )}
                </div>
            </div>

            {/* MODAL NOUVELLE DEMANDE DE PRÊT */}
            <NewLoanModal
                open={showNewLoanModal}
                onClose={closeNewLoanModal}
                darkMode={darkMode}
            />

            {/* MODAL PAYER UNE ÉCHÉANCE */}
            <PayInstallmentModal
                open={showPayInstallmentModal}
                onClose={closePayInstallmentModal}
                loan={selectedLoanForPayment}
                darkMode={darkMode}
                formatCurrency={formatCurrency}
            />

        </div>
    );
};

export default Loans;
