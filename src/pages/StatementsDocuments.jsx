// src/pages/StatementsDocuments.jsx
import React, { useMemo, useState } from "react";
import {
  FileText,
  Download,
  Search,
  Filter,
  Calendar,
  CreditCard,
  Eye,
  ArrowLeft,
} from "lucide-react";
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

const documentsMock = [
  {
    id: 1,
    type: "Relevé mensuel",
    period: "Novembre 2025",
    date: "2025-11-30",
    accountName: "Compte courant principal",
    format: "PDF",
    size: "650 Ko",
    category: "RELEVE",
  },
  {
    id: 2,
    type: "Relevé mensuel",
    period: "Octobre 2025",
    date: "2025-10-31",
    accountName: "Compte courant principal",
    format: "PDF",
    size: "620 Ko",
    category: "RELEVE",
  },
  {
    id: 3,
    type: "Attestation de solde",
    period: "Au 21/11/2025",
    date: "2025-11-21",
    accountName: "Compte épargne projet",
    format: "PDF",
    size: "150 Ko",
    category: "ATTESTATION",
  },
  {
    id: 4,
    type: "Justificatif de virement",
    period: "Virement du 19/11/2025",
    date: "2025-11-19",
    accountName: "Compte courant principal",
    format: "PDF",
    size: "120 Ko",
    category: "VIREMENT",
  },
  {
    id: 5,
    type: "Relevé mensuel",
    period: "Septembre 2025",
    date: "2025-09-30",
    accountName: "Compte salaire",
    format: "PDF",
    size: "540 Ko",
    category: "RELEVE",
  },
];

const StatementsDocuments = ({ darkMode = false }) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [accountFilter, setAccountFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [periodFilter, setPeriodFilter] = useState("3M"); // 3M, 6M, TOUT

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textColor = darkMode ? "text-gray-300" : "text-gray-600";

  const containerBg = darkMode
    ? "bg-black/30 border border-white/10"
    : "bg-white/80 border border-gray-200";

  const filteredDocs = useMemo(() => {
    return documentsMock.filter((doc) => {
      if (accountFilter !== "ALL" && doc.accountName !== accountFilter) return false;
      if (typeFilter !== "ALL") {
        if (typeFilter === "RELEVE" && doc.category !== "RELEVE") return false;
        if (typeFilter === "ATTESTATION" && doc.category !== "ATTESTATION")
          return false;
        if (typeFilter === "VIREMENT" && doc.category !== "VIREMENT") return false;
      }

      // Ici periodFilter est décoratif, tu pourras plus tard filtrer réellement sur la date.
      if (search) {
        const s = search.toLowerCase();
        if (
          !doc.type.toLowerCase().includes(s) &&
          !doc.period.toLowerCase().includes(s) &&
          !doc.accountName.toLowerCase().includes(s)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [search, accountFilter, typeFilter, periodFilter]);

  const totalDocs = documentsMock.length;
  const relevesCount = documentsMock.filter((d) => d.category === "RELEVE").length;
  const attestationsCount = documentsMock.filter(
    (d) => d.category === "ATTESTATION"
  ).length;

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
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
              Relevés & documents
            </h2>
            <p className={`mt-1 text-sm ${textColor}`}>
              Téléchargez vos relevés bancaires, attestations et justificatifs de
              paiement en toute sécurité.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/services/statements/generate")}
            className="inline-flex items-center gap-2 rounded-lg bg-white/90 px-4 py-2 text-sm font-semibold text-[#c8102e] border border-[#c8102e]/40 hover:bg-[#fde8ea]"
          >
            <FileText size={16} />
            Générer un relevé
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#a40d24]"
          >
            <Download size={16} />
            Télécharger le dernier relevé
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-white dark:bg-black/30 dark:border-white/10 dark:text-gray-200"
          >
            <Filter size={16} />
            Options avancées
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          className={
            "rounded-2xl p-4 shadow-sm " +
            (darkMode
              ? "bg-black/30 border border-white/10"
              : "bg-white/80 border border-gray-200")
          }
        >
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Nombre total de documents
          </p>
          <p className={`mt-2 text-2xl font-bold ${titleColor}`}>{totalDocs}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Relevés, attestations et justificatifs
          </p>
        </div>

        <div
          className={
            "rounded-2xl p-4 shadow-sm " +
            (darkMode
              ? "bg-black/30 border border-white/10"
              : "bg-white/80 border border-gray-200")
          }
        >
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Relevés bancaires
          </p>
          <p className="mt-2 text-2xl font-bold text-[#c8102e]">
            {relevesCount}
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Relevés mensuels disponibles
          </p>
        </div>

        <div
          className={
            "rounded-2xl p-4 shadow-sm " +
            (darkMode
              ? "bg-black/30 border border-white/10"
              : "bg-white/80 border border-gray-200")
          }
        >
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Attestations & justificatifs
          </p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {attestationsCount}
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Attestations de solde, justificatifs de virement
          </p>
        </div>
      </div>

      {/* SEARCH + PERIOD + ACCOUNT FILTERS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Rechercher (type, période, compte)..."
            className="w-full rounded-full border border-gray-300 bg-white/80 px-9 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/70"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Period filter */}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className={darkMode ? "text-gray-200" : "text-gray-500"}>
            Période :
          </span>
          <button
            type="button"
            onClick={() => setPeriodFilter("3M")}
            className={`px-3 py-1 rounded-full border text-xs ${periodFilter === "3M"
                ? "bg-[#c8102e] text-white border-[#c8102e]"
                : "border-gray-300 text-gray-600 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
              }`}
          >
            3 derniers mois
          </button>
          <button
            type="button"
            onClick={() => setPeriodFilter("6M")}
            className={`px-3 py-1 rounded-full border text-xs ${periodFilter === "6M"
                ? "bg-[#c8102e] text-white border-[#c8102e]"
                : "border-gray-300 text-gray-600 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
              }`}
          >
            6 derniers mois
          </button>
          <button
            type="button"
            onClick={() => setPeriodFilter("TOUT")}
            className={`px-3 py-1 rounded-full border text-xs ${periodFilter === "TOUT"
                ? "bg-[#c8102e] text-white border-[#c8102e]"
                : "border-gray-300 text-gray-600 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
              }`}
          >
            Tout l&apos;historique
          </button>
        </div>
      </div>

      {/* TYPE + ACCOUNT FILTERS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Type docs */}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className={darkMode ? "text-gray-200" : "text-gray-500"}>
            Type :
          </span>
          <button
            type="button"
            onClick={() => setTypeFilter("ALL")}
            className={`px-3 py-1 rounded-full border text-xs ${typeFilter === "ALL"
                ? "bg-[#c8102e] text-white border-[#c8102e]"
                : "border-gray-300 text-gray-600 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
              }`}
          >
            Tous
          </button>
          <button
            type="button"
            onClick={() => setTypeFilter("RELEVE")}
            className={`px-3 py-1 rounded-full border text-xs ${typeFilter === "RELEVE"
                ? "bg-[#c8102e] text-white border-[#c8102e]"
                : "border-gray-300 text-gray-600 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
              }`}
          >
            Relevés
          </button>
          <button
            type="button"
            onClick={() => setTypeFilter("ATTESTATION")}
            className={`px-3 py-1 rounded-full border text-xs ${typeFilter === "ATTESTATION"
                ? "bg-[#c8102e] text-white border-[#c8102e]"
                : "border-gray-300 text-gray-600 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
              }`}
          >
            Attestations
          </button>
          <button
            type="button"
            onClick={() => setTypeFilter("VIREMENT")}
            className={`px-3 py-1 rounded-full border text-xs ${typeFilter === "VIREMENT"
                ? "bg-[#c8102e] text-white border-[#c8102e]"
                : "border-gray-300 text-gray-600 bg-white/70 hover:bg-gray-100 dark:text-gray-200 dark:bg-black/30"
              }`}
          >
            Justificatifs de virement
          </button>
        </div>

        {/* Account select */}
        <div className="flex items-center gap-2 text-sm">
          <span className={darkMode ? "text-gray-200" : "text-gray-500"}>
            Compte :
          </span>
          <div className="relative">
            <select
              className="appearance-none rounded-full border border-gray-300 bg-white/80 pl-3 pr-8 py-1.5 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:border-white/10 dark:text-gray-100"
              value={accountFilter}
              onChange={(e) => setAccountFilter(e.target.value)}
            >
              <option value="ALL">Tous les comptes</option>
              {accountsMock.map((acc) => (
                <option key={acc.id} value={acc.name}>
                  {acc.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-gray-400">
              <Calendar size={14} />
            </span>
          </div>
        </div>
      </div>

      {/* LISTE DES DOCUMENTS */}
      <div className="space-y-3">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="rounded-2xl border border-gray-100 dark:border-white/10 bg-white/80 dark:bg-black/30 px-4 py-3 md:px-5 md:py-4 shadow-sm flex items-center justify-between gap-3 hover:border-[#f199a6] hover:bg-[#fde8ea]/70 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#c8102e]/15 text-[#c8102e] flex items-center justify-center">
                <FileText size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {doc.type}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {doc.period} • {doc.accountName}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {doc.format} • {doc.size} • Généré le {doc.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  navigate("/statements/detail", {
                    state: {
                      document: doc,
                    },
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white/90 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg白"
              >
                <Eye size={14} />
                Voir
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-lg bg-[#c8102e] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#a40d24]"
              >
                <Download size={14} />
                Télécharger
              </button>
            </div>
          </div>
        ))}

        {filteredDocs.length === 0 && (
          <div className={containerBg + " rounded-2xl p-6 text-center text-sm"}>
            <p className={textColor}>
              Aucun document ne correspond à ces filtres. Modifiez les critères
              de recherche pour afficher d&apos;autres relevés ou attestations.
            </p>
          </div>
        )}
      </div>

      {/* INFO */}
      <div
        className={
          "rounded-xl p-4 flex items-start gap-3 " +
          (darkMode
            ? "bg-black/30 border border-white/10"
            : "bg-white/80 border border-gray-200")
        }
      >
        <CreditCard size={18} className="text-[#c8102e] mt-0.5" />
        <p className={`text-sm ${textColor}`}>
          Vos documents sont conservés de manière sécurisée et restent
          téléchargeables pendant plusieurs années. Pour des besoins spécifiques
          (relevé détaillé, attestation personnalisée, etc.), veuillez contacter
          votre agence eFirst.
        </p>
      </div>
    </div>
  );
};

export default StatementsDocuments;
