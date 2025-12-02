// src/pages/GenerateStatement.jsx
import React, { useState } from "react";
import { FileText, Calendar, CreditCard, CheckCircle2, ArrowLeft, } from "lucide-react";
import { useNavigate } from "react-router-dom";

const accountsMock = [
    {
        id: 1,
        name: "Compte courant principal",
        number: "001-245678-01",
        currency: "CDF",
    },
    {
        id: 2,
        name: "Compte épargne projet",
        number: "001-987654-02",
        currency: "USD",
    },
    {
        id: 3,
        name: "Compte salaire",
        number: "001-332211-03",
        currency: "CDF",
    },
];

const GenerateStatement = ({ darkMode = false }) => {
    const navigate = useNavigate();

    const [docType, setDocType] = useState("RELEVE_MENSUEL"); // RELEVE_MENSUEL | RELEVE_PERSONNALISE | ATTESTATION_SOLDE
    const [accountId, setAccountId] = useState(accountsMock[0]?.id ?? null);
    const [month, setMonth] = useState("11");
    const [year, setYear] = useState("2025");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [format, setFormat] = useState("PDF"); // PDF | EXCEL
    const [reason, setReason] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successInfo, setSuccessInfo] = useState(null);

    const titleColor = darkMode ? "text-white" : "text-gray-900";
    const textColor = darkMode ? "text-gray-300" : "text-gray-600";

    const selectedAccount = accountsMock.find(
        (a) => a.id === Number(accountId)
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!accountId) return;

        // Ici tu pourras plus tard appeler ton API eFirst
        setIsSubmitting(true);
        setTimeout(() => {
            const ref = "DOC-" + Date.now().toString().slice(-8);
            setIsSubmitting(false);
            setSuccessInfo({
                reference: ref,
                generatedAt: new Date().toLocaleString("fr-FR"),
            });
        }, 800);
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
                            <h2 className={`text-3xl font-bold ${titleColor}`}>
                                Générer un relevé / document
                            </h2>
                            <p className={`mt-1 text-sm ${textColor}`}>
                                Choisissez le compte, la période et le format du document à générer.
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            {/* CONTENU PRINCIPAL */}
            <div
                className={
                    "rounded-2xl p-6 shadow-sm " +
                    (darkMode
                        ? "bg-black/30 border border-white/10"
                        : "bg-white/80 border border-gray-200")
                }
            >
                {!successInfo ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Type de document */}
                        <div>
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                                Type de document
                            </p>
                            <div className="flex flex-wrap gap-2 text-xs">
                                <button
                                    type="button"
                                    onClick={() => setDocType("RELEVE_MENSUEL")}
                                    className={`px-3 py-1.5 rounded-full border ${docType === "RELEVE_MENSUEL"
                                        ? "bg-[#c8102e] text-white border-[#c8102e]"
                                        : "border-gray-300 text-gray-700 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
                                        }`}
                                >
                                    Relevé mensuel
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setDocType("RELEVE_PERSONNALISE")}
                                    className={`px-3 py-1.5 rounded-full border ${docType === "RELEVE_PERSONNALISE"
                                        ? "bg-[#c8102e] text-white border-[#c8102e]"
                                        : "border-gray-300 text-gray-700 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
                                        }`}
                                >
                                    Relevé personnalisé
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setDocType("ATTESTATION_SOLDE")}
                                    className={`px-3 py-1.5 rounded-full border ${docType === "ATTESTATION_SOLDE"
                                        ? "bg-[#c8102e] text-white border-[#c8102e]"
                                        : "border-gray-300 text-gray-700 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
                                        }`}
                                >
                                    Attestation de solde
                                </button>
                            </div>
                        </div>

                        {/* Compte + Format */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Compte */}
                            <div>
                                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                                    Compte concerné
                                </label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                                        <CreditCard size={16} />
                                    </span>
                                    <select
                                        className="w-full rounded-lg border border-gray-300 bg-white/80 pl-9 pr-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:border-white/10 dark:text-gray-100"
                                        value={accountId}
                                        onChange={(e) => setAccountId(e.target.value)}
                                    >
                                        {accountsMock.map((acc) => (
                                            <option key={acc.id} value={acc.id}>
                                                {acc.name} • {acc.number}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                {selectedAccount && (
                                    <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                                        Devise : {selectedAccount.currency}
                                    </p>
                                )}
                            </div>

                            {/* Format */}
                            <div>
                                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                                    Format du document
                                </label>
                                <div className="flex gap-2 text-xs">
                                    <button
                                        type="button"
                                        onClick={() => setFormat("PDF")}
                                        className={`px-3 py-1.5 rounded-full border ${format === "PDF"
                                            ? "bg-[#c8102e] text-white border-[#c8102e]"
                                            : "border-gray-300 text-gray-700 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
                                            }`}
                                    >
                                        PDF
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFormat("EXCEL")}
                                        className={`px-3 py-1.5 rounded-full border ${format === "EXCEL"
                                            ? "bg-[#c8102e] text-white border-[#c8102e]"
                                            : "border-gray-300 text-gray-700 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
                                            }`}
                                    >
                                        Excel (XLSX)
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Période */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {docType === "RELEVE_MENSUEL" && (
                                <>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                                            Mois
                                        </label>
                                        <select
                                            className="w-full rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:border-white/10 dark:text-gray-100"
                                            value={month}
                                            onChange={(e) => setMonth(e.target.value)}
                                        >
                                            <option value="1">Janvier</option>
                                            <option value="2">Février</option>
                                            <option value="3">Mars</option>
                                            <option value="4">Avril</option>
                                            <option value="5">Mai</option>
                                            <option value="6">Juin</option>
                                            <option value="7">Juillet</option>
                                            <option value="8">Août</option>
                                            <option value="9">Septembre</option>
                                            <option value="10">Octobre</option>
                                            <option value="11">Novembre</option>
                                            <option value="12">Décembre</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                                            Année
                                        </label>
                                        <input
                                            type="number"
                                            min="2000"
                                            max="2100"
                                            className="w-full rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:border-white/10 dark:text-gray-100"
                                            value={year}
                                            onChange={(e) => setYear(e.target.value)}
                                        />
                                    </div>
                                </>
                            )}

                            {docType === "RELEVE_PERSONNALISE" && (
                                <>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                                            Date début
                                        </label>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                                                <Calendar size={16} />
                                            </span>
                                            <input
                                                type="date"
                                                className="w-full rounded-lg border border-gray-300 bg-white/80 pl-9 pr-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:border-white/10 dark:text-gray-100"
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                                            Date fin
                                        </label>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                                                <Calendar size={16} />
                                            </span>
                                            <input
                                                type="date"
                                                className="w-full rounded-lg border border-gray-300 bg-white/80 pl-9 pr-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:border-white/10 dark:text-gray-100"
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}

                            {docType === "ATTESTATION_SOLDE" && (
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                                        Motif / destination (facultatif)
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:border-white/10 dark:text-gray-100"
                                        value={reason}
                                        onChange={(e) => setReason(e.target.value)}
                                        placeholder="Ex : Ambassade, bailleur, établissement scolaire..."
                                    />
                                </div>
                            )}
                        </div>

                        {/* BOUTONS */}
                        <div className="flex flex-wrap gap-3 justify-end">
                            <button
                                type="button"
                                onClick={() => navigate("/statements")}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-gray-100 dark:bg-black/30 dark:text-gray-200 dark:border-white/10"
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#c8102e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a40d24] disabled:opacity-70"
                            >
                                {isSubmitting ? "Génération en cours..." : "Générer le document"}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                <CheckCircle2 size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-emerald-700">
                                    Document généré avec succès
                                </p>
                                <p className={`text-xs ${textColor}`}>
                                    Référence :{" "}
                                    <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">
                                        {successInfo.reference}
                                    </span>{" "}
                                    • {successInfo.generatedAt}
                                </p>
                            </div>
                        </div>

                        <p className={`text-sm ${textColor}`}>
                            Le document est maintenant disponible dans la liste de vos
                            relevés & documents. Vous pouvez le consulter ou le télécharger
                            depuis l&apos;écran précédent.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/statements/detail", {
                                        state: {
                                            document: {
                                                type:
                                                    docType === "ATTESTATION_SOLDE"
                                                        ? "Attestation de solde"
                                                        : "Relevé généré",
                                                period:
                                                    docType === "RELEVE_MENSUEL"
                                                        ? `Mois ${month}/${year}`
                                                        : docType === "RELEVE_PERSONNALISE"
                                                            ? `Du ${startDate || "??"} au ${endDate || "??"}`
                                                            : reason || "Attestation standard",
                                                accountName: selectedAccount?.name,
                                                format,
                                                size: "—",
                                                date: successInfo.generatedAt.split(" ")[0],
                                            },
                                        },
                                    })
                                }
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-gray-100 dark:bg黑/30 dark:text-gray-200 dark:border-white/10"
                            >
                                <FileText size={16} />
                                Voir un aperçu
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("/statements")}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#c8102e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a40d24]"
                            >
                                Retour aux relevés
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GenerateStatement;
