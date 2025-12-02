// src/pages/Dashboard.jsx
import React, { useState, useMemo } from "react";
import {
  Eye,
  EyeOff,
  ArrowRightLeft,
  Wallet,
  Send,
  ChevronRight,
  BarChart3,
} from "lucide-react";

// IMPORTANT : adapte le chemin si besoin (Dashboard.jsx est dans src/pages)
import slantedGradient from "../assets/slanted-gradient.svg";

// Mock comptes (cohérent avec Mes comptes)
const accounts = [
  {
    id: 1,
    name: "Arnold Kalunda Mulamba",
    label: "CHECKING",
    type: "Compte courant",
    number: "7110*****5350",
    currency: "USD",
    balance: 101.39,
  },
  {
    id: 2,
    name: "Arnold Kalunda Mulamba",
    label: "CHECKING",
    type: "Compte courant",
    number: "7110*****5351",
    currency: "CDF",
    balance: 250.75,
  },
  {
    id: 3,
    name: "Arnold Kalunda Mulamba",
    label: "SAVINGS",
    type: "Épargne",
    number: "7110*****9999",
    currency: "USD",
    balance: 2300.5,
  },
];

const Dashboard = ({ darkMode }) => {
  const [showBalance, setShowBalance] = useState(true);

  // Greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Bonjour";
    if (hour < 18) return "Bon après-midi";
    return "Bonsoir";
  };

  const greeting = getGreeting();

  // Totaux basés sur les comptes
  const { totalBalance, totalUSD, totalCDF } = useMemo(() => {
    let usd = 0;
    let cdf = 0;

    accounts.forEach((acc) => {
      if (acc.currency === "USD") usd += acc.balance;
      if (acc.currency === "CDF") cdf += acc.balance;
    });

    // Ici on fait juste usd + cdf pour la démo (pas de vrai taux de change)
    const total = usd + cdf;
    return { totalBalance: total, totalUSD: usd, totalCDF: cdf };
  }, []);

  // Mock transactions
  const transactions = [
    {
      id: 1,
      label: "Transfert à Patrick",
      amount: -85000,
      currency: "CDF",
      date: "Aujourd’hui - 14:20",
      icon: <Send size={18} />,
    },
    {
      id: 2,
      label: "Airtel Money Top-up",
      amount: -20,
      currency: "USD",
      date: "Hier - 18:10",
      icon: <ArrowRightLeft size={18} />,
    },
    {
      id: 3,
      label: "Salaire",
      amount: 500000,
      currency: "CDF",
      date: "20 Nov - 09:00",
      icon: <Wallet size={18} />,
    },
  ];

  const formatCurrency = (amount, cur) => {
    try {
      return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: cur || "USD",
        maximumFractionDigits: 2,
      }).format(amount);
    } catch {
      return `${amount} ${cur}`;
    }
  };

  const whiteText = darkMode ? "text-white" : "text-gray-900";

  return (
    <div className="space-y-10">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={`text-3xl font-bold ${whiteText}`}>
            {greeting}, Arnold 👋
          </h2>
          <p
            className={`mt-1 text-sm ${darkMode ? "text-gray-300" : "text-gray-600"
              }`}
          >
            Bienvenue sur votre tableau de bord eFirst.
          </p>
        </div>

        {/* Hide Balance Button */}
        <button
          onClick={() => setShowBalance((p) => !p)}
          className="flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-lg border border-gray-300 bg-white/40 backdrop-blur-sm hover:bg-white/70 dark:bg-white/10 dark:border-white/20 dark:hover:bg-white/20 transition"
        >
          {showBalance ? <EyeOff size={16} /> : <Eye size={16} />}
          {showBalance ? "Masquer" : "Afficher"}
        </button>
      </div>

      {/* SLIDER CARTES BANCAIRES ROUGES */}
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-4 min-w-full">
          {accounts.map((acc) => (
            <div
              key={acc.id}
              className="relative w-[270px] sm:w-[320px] h-[190px] rounded-3xl overflow-hidden shadow-xl flex-shrink-0"
              style={{
                backgroundImage: `url(${slantedGradient})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundColor: "#7a0b1d",
              }}
            >
              {/* Overlay pour densifier le rouge */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#5b0012]/90 via-[#c8102e]/90 to-[#8b001e]/95" />

              <div className="relative h-full flex flex-col justify-between p-4 text-white">
                {/* Haut : nom + badge type */}
                <div className="flex items-start justify-between">
                  <p className="text-xs font-medium">
                    {acc.name}
                  </p>
                  <span className="px-2 py-1 rounded-full text-[10px] uppercase tracking-wide bg-white/15 border border-white/30">
                    {acc.label}
                  </span>
                </div>

                {/* Centre : solde */}
                <div>
                  <p className="text-xs font-semibold opacity-80">
                    {acc.currency}
                  </p>
                  <p className="text-2xl font-bold">
                    {showBalance
                      ? acc.currency === "CDF"
                        ? formatCurrency(acc.balance, "CDF")
                        : formatCurrency(acc.balance, "USD")
                      : "••••••"}
                  </p>
                </div>

                {/* Bas : numéro + œil + type */}
                <div className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="font-mono">
                      {acc.number}
                    </span>
                    <span className="opacity-80">
                      <Eye size={14} />
                    </span>
                    <span className="opacity-80">· {acc.type}</span>
                  </div>
                  <BarChart3 size={16} className="opacity-80" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GLOBAL BALANCE */}
      <div className="rounded-3xl bg-white/40 dark:bg-black/30 backdrop-blur-xl shadow border border-gray-300/30 dark:border-white/10 p-6">
        <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
          Solde total
        </p>
        <p className={`text-4xl font-bold mt-2 ${whiteText}`}>
          {showBalance ? formatCurrency(totalBalance, "CDF") : "••••••"}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          CDF + USD convertis
        </p>
      </div>

      {/* ACTION SHORTCUTS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { name: "Virement", icon: <ArrowRightLeft size={22} />, path: "/transactions/transfers" },
          { name: "Paiement", icon: <Send size={22} />, path: "/services/payments" },
          { name: "Recharger", icon: <Wallet size={22} />, path: "/services/topup"  },
        ].map((action, index) => (
          <button
            onClick={() => {
              if (action.path) window.location.href = action.path;
            }}
            key={index}
            className="flex flex-col items-center gap-2 bg-white/40 dark:bg-black/30 backdrop-blur-xl p-4 rounded-2xl shadow border border-gray-300/30 dark:border-white/10 hover:bg-white/70 dark:hover:bg-white/10 transition"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#c8102e]/15 text-[#c8102e]">
              {action.icon}
            </div>
            <span className={`text-sm font-medium ${whiteText}`}>
              {action.name}
            </span>
          </button>
        ))}
      </div>

      {/* MINI STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-black/30 backdrop-blur-xl border border-gray-300/30 dark:border-white/10 shadow">
          <p className="text-xs text-gray-500 dark:text-gray-400">CDF</p>
          <p className={`text-xl font-semibold mt-1 ${whiteText}`}>
            {showBalance ? formatCurrency(totalCDF, "CDF") : "••••••"}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white/40 dark:bg-black/30 backdrop-blur-xl border border-gray-300/30 dark:border-white/10 shadow">
          <p className="text-xs text-gray-500 dark:text-gray-400">USD</p>
          <p className={`text-xl font-semibold mt-1 ${whiteText}`}>
            {showBalance ? formatCurrency(totalUSD, "USD") : "••••••"}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white/40 dark:bg-black/30 backdrop-blur-xl border border-gray-300/30 dark:border-white/10 shadow">
          <p className="text-xs text-gray-500 dark:text-gray-400">Comptes</p>
          <p className={`text-xl font-semibold mt-1 ${whiteText}`}>
            {accounts.length}
          </p>
        </div>
      </div>

      {/* TRANSACTIONS RECENTES */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className={`text-lg font-semibold ${whiteText}`}>
            Transactions récentes
          </h3>
          <button className="text-sm text-[#c8102e] flex items-center gap-1">
            Voir tout <ChevronRight size={16} />
          </button>
        </div>

        <div className="space-y-3">
          {transactions.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between rounded-2xl bg-white/40 dark:bg-black/30 backdrop-blur-xl border border-gray-300/30 dark:border-white/10 p-4 shadow"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#c8102e]/15 text-[#c8102e]">
                  {t.icon}
                </div>
                <div>
                  <p className={`font-medium text-sm ${whiteText}`}>{t.label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t.date}
                  </p>
                </div>
              </div>

              <p
                className={`font-semibold ${t.amount < 0 ? "text-red-500" : "text-emerald-500"
                  }`}
              >
                {formatCurrency(t.amount, t.currency)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
