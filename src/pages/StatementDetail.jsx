// src/pages/StatementDetail.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, Download } from "lucide-react";

const mockLines = [
  {
    id: 1,
    date: "2025-11-19",
    label: "Transfert vers épargne projet",
    debit: 250000,
    credit: 0,
    currency: "CDF",
    balance: 1200000,
  },
  {
    id: 2,
    date: "2025-11-20",
    label: "Paiement facture électricité",
    debit: 45000,
    credit: 0,
    currency: "CDF",
    balance: 1155000,
  },
  {
    id: 3,
    date: "2025-11-21",
    label: "Salaire reçu",
    debit: 0,
    credit: 500000,
    currency: "CDF",
    balance: 1655000,
  },
];

const formatCurrency = (amount, currency) => {
  if (!amount) amount = 0;
  try {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: currency || "CDF",
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency || ""}`;
  }
};

const StatementDetail = ({ darkMode = false }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const doc = location.state?.document;

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textColor = darkMode ? "text-gray-300" : "text-gray-600";

  const containerBg = darkMode
    ? "bg-black/30 border border-white/10"
    : "bg-white/85 border border-gray-200";

  const currency = "CDF";

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-full border border-gray-300 bg-white/80 px-2.5 py-2 hover:bg-gray-100 dark:bg-black/30 dark:border-white/10"
          >
            <ArrowLeft size={18} className={darkMode ? "text-gray-100" : "text-gray-700"} />
          </button>
          <div>
            <h2 className={`text-2xl font-bold ${titleColor}`}>
              Détail du document
            </h2>
            <p className={`mt-1 text-sm ${textColor}`}>
              {doc?.type || "Relevé"} • {doc?.period || "Période non précisée"}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a40d24]"
        >
          <Download size={16} />
          Télécharger en PDF
        </button>
      </div>

      {/* INFO DOCUMENT */}
      <div className={containerBg + " rounded-2xl p-5 shadow-sm"}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#c8102e]/15 text-[#c8102e] flex items-center justify-center">
              <FileText size={20} />
            </div>
            <div>
              <p className={`text-sm font-semibold ${titleColor}`}>
                {doc?.type || "Relevé de compte"}
              </p>
              <p className={`text-xs ${textColor}`}>
                Compte : {doc?.accountName || "Compte courant principal"}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                Généré le {doc?.date || "—"} • Format {doc?.format || "PDF"}
              </p>
            </div>
          </div>

          <div className="text-right text-xs">
            <p className="text-gray-500 dark:text-gray-400">
              Solde initial (mock)
            </p>
            <p className={`font-semibold ${titleColor}`}>
              {formatCurrency(1200000, currency)}
            </p>
            <p className="mt-1 text-gray-500 dark:text-gray-400">
              Solde final (mock)
            </p>
            <p className={`font-semibold ${titleColor}`}>
              {formatCurrency(1655000, currency)}
            </p>
          </div>
        </div>
      </div>

      {/* TABLEAU DES MOUVEMENTS */}
      <div className={containerBg + " rounded-2xl p-5 shadow-sm"}>
        <p className={`text-sm font-semibold mb-3 ${titleColor}`}>
          Mouvements du relevé (exemple)
        </p>

        <div className="overflow-x-auto text-xs">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-100/80 dark:bg-white/5">
                <th className="border-b border-gray-200 dark:border-white/10 px-3 py-2 text-left text-gray-600 dark:text-gray-300">
                  Date
                </th>
                <th className="border-b border-gray-200 dark:border-white/10 px-3 py-2 text-left text-gray-600 dark:text-gray-300">
                  Libellé
                </th>
                <th className="border-b border-gray-200 dark:border-white/10 px-3 py-2 text-right text-gray-600 dark:text-gray-300">
                  Débit
                </th>
                <th className="border-b border-gray-200 dark:border-white/10 px-3 py-2 text-right text-gray-600 dark:text-gray-300">
                  Crédit
                </th>
                <th className="border-b border-gray-200 dark:border-white/10 px-3 py-2 text-right text-gray-600 dark:text-gray-300">
                  Solde
                </th>
              </tr>
            </thead>
            <tbody>
              {mockLines.map((line, idx) => (
                <tr
                  key={line.id}
                  className={
                    idx % 2 === 0
                      ? "bg-white/80 dark:bg-white/0"
                      : "bg-gray-50/80 dark:bg-white/5"
                  }
                >
                  <td className="px-3 py-2 border-b border-gray-100 dark:border-white/5 text-gray-700 dark:text-gray-100">
                    {line.date}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100 dark:border-white/5 text-gray-700 dark:text-gray-100">
                    {line.label}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100 dark:border-white/5 text-right text-[#c8102e]">
                    {line.debit
                      ? formatCurrency(line.debit, line.currency)
                      : ""}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100 dark:border-white/5 text-right text-emerald-600">
                    {line.credit
                      ? formatCurrency(line.credit, line.currency)
                      : ""}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100 dark:border-white/5 text-right text-gray-800 dark:text-gray-50">
                    {formatCurrency(line.balance, line.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className={`mt-3 text-[11px] ${textColor}`}>
          Ce relevé est l'ensemble de vos mouvements effectués dans la période demandée sur l'interface.
          eFirst / core banking.
        </p>
      </div>
    </div>
  );
};

export default StatementDetail;
