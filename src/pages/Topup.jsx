// src/pages/Topup.jsx
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import {
  ChevronRight,
  Smartphone,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

const accountsMock = [
  {
    id: 1,
    name: "Compte courant principal",
    number: "001-245678-01",
    currency: "CDF",
    balance: 1450000.75,
    isPrimary: true,
  },
  {
    id: 2,
    name: "Compte salaire",
    number: "001-332211-03",
    currency: "CDF",
    balance: 245000,
    isPrimary: false,
  },
];

const operators = [
  { id: 1, name: "Airtel", color: "text-red-600", bg: "bg-red-50" },
  { id: 2, name: "Orange", color: "text-orange-600", bg: "bg-orange-50" },
  { id: 3, name: "Vodacom", color: "text-blue-600", bg: "bg-blue-50" },
  { id: 4, name: "Africell", color: "text-purple-600", bg: "bg-purple-50" },
];

const mobileMoney = [
  { id: 1, name: "Airtel Money", color: "text-red-600", bg: "bg-red-50" },
  { id: 2, name: "Orange Money", color: "text-orange-600", bg: "bg-orange-50" },
  { id: 3, name: "M-Pesa", color: "text-green-600", bg: "bg-green-50" },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "CDF",
  }).format(amount);

const Topup = ({ darkMode = false }) => {

  const navigate = useNavigate();

  const [tab, setTab] = useState("PHONE"); // PHONE | WALLET
  const [step, setStep] = useState(1);

  // Common fields
  const [showBalance, setShowBalance] = useState(true);

  // PHONE fields
  const [selectedOperator, setSelectedOperator] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [amount, setAmount] = useState("");

  // WALLET fields
  const [selectedMM, setSelectedMM] = useState(null);
  const [walletNumber, setWalletNumber] = useState("");
  const [walletAmount, setWalletAmount] = useState("");

  // Source account
  const [accountId, setAccountId] = useState(accountsMock[0].id);

  // OTP
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textColor = darkMode ? "text-gray-300" : "text-gray-600";

  const cardBg = darkMode
    ? "bg-black/30 border border-white/10"
    : "bg-white/80 border border-gray-200";

  const isPhoneValid =
    selectedOperator && phoneNumber.length >= 9 && Number(amount) > 0;

  const isWalletValid =
    selectedMM && walletNumber.length >= 9 && Number(walletAmount) > 0;

  const handleConfirm = () => {
    if (otp.length !== 6) {
      setError("Veuillez saisir un code OTP de 6 chiffres.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Recharge effectuée avec succès !");
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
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
          <h2 className={`text-3xl font-bold ${titleColor}`}>Recharger</h2>
          <p className={`mt-1 text-sm ${textColor}`}>
            Rechargez votre téléphone ou approvisionnez votre compte via Mobile Money.
          </p>
        </div>
      </div>

      {/* TABS */}
      <div className="flex gap-3">
        <button
          onClick={() => {
            setStep(1);
            setTab("PHONE");
          }}
          className={`px-4 py-2 rounded-full text-sm font-semibold ${tab === "PHONE"
            ? "bg-[#c8102e] text-white"
            : "bg-white/70 border border-gray-300 dark:bg-black/20 dark:text-white"
            }`}
        >
          Recharge téléphone
        </button>

        <button
          onClick={() => {
            setStep(1);
            setTab("WALLET");
          }}
          className={`px-4 py-2 rounded-full text-sm font-semibold ${tab === "WALLET"
            ? "bg-[#c8102e] text-white"
            : "bg-white/70 border border-gray-300 dark:bg-black/20 dark:text-white"
            }`}
        >
          Recharge via Mobile Money
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* ========================== */}
      {/* STEP 1 - PHONE */}
      {/* ========================== */}
      {tab === "PHONE" && step === 1 && (
        <div className="space-y-6">
          {/* OPERATORS */}
          <div className={cardBg + " p-4 rounded-2xl"}>
            <p className={`text-sm font-medium ${textColor} mb-3`}>
              Choisir un opérateur
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {operators.map((op) => (
                <button
                  key={op.id}
                  onClick={() => setSelectedOperator(op)}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center text-sm ${selectedOperator?.id === op.id
                    ? "bg-[#fde8ea] border-[#c8102e]"
                    : "bg-white/70 dark:bg-black/20 border-gray-200"
                    }`}
                >
                  <Smartphone className={op.color + " mb-1"} size={20} />
                  {op.name}
                </button>
              ))}
            </div>
          </div>

          {/* NUMBER & AMOUNT */}
          <div className={cardBg + " p-4 rounded-2xl space-y-3"}>
            <div>
              <label className="text-xs text-gray-500">Numéro à recharger</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 bg-white/70 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#c8102e]/50"
                placeholder="+243..."
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs text-gray-500">Montant (CDF)</label>
              <input
                type="number"
                className="w-full mt-1 px-3 py-2 bg-white/70 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#c8102e]/50"
                placeholder="Ex : 5000"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>

          {/* ACCOUNT SELECTION */}
          <div className={cardBg + " p-4 rounded-2xl space-y-3"}>
            <p className="text-sm font-medium text-gray-700">Sélectionner le compte débité</p>

            {accountsMock.map((acc) => (
              <button
                key={acc.id}
                onClick={() => setAccountId(acc.id)}
                className={`w-full p-3 rounded-xl border text-left ${accountId === acc.id
                  ? "bg-[#fde8ea] border-[#c8102e]"
                  : "bg-white/70 dark:bg-black/20 border-gray-200"
                  }`}
              >
                <p className="font-semibold text-gray-800 dark:text-white">
                  {acc.name}
                  {acc.isPrimary && (
                    <span className="ml-1 text-[10px] bg-[#fde8ea] text-[#c8102e] px-2 py-0.5 rounded-full">
                      Principal
                    </span>
                  )}
                </p>
                <p className="text-xs text-gray-500">{acc.number}</p>
                <p className="text-xs text-gray-600 mt-1">
                  Solde :{" "}
                  {showBalance ? formatCurrency(acc.balance) : "••••••"}
                </p>
              </button>
            ))}

            <button
              className="text-xs text-gray-600 underline mt-1"
              onClick={() => setShowBalance((p) => !p)}
            >
              {showBalance ? "Masquer soldes" : "Afficher soldes"}
            </button>
          </div>

          {/* BTN NEXT */}
          <div className="flex justify-end">
            <button
              disabled={!isPhoneValid}
              onClick={() => setStep(2)}
              className="px-5 py-2.5 rounded-lg bg-[#c8102e] text-white text-sm font-semibold flex items-center gap-2 disabled:opacity-40"
            >
              Continuer <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* ========================== */}
      {/* STEP 1 - WALLET */}
      {/* ========================== */}
      {tab === "WALLET" && step === 1 && (
        <div className="space-y-6">
          {/* MOBILE MONEY */}
          <div className={cardBg + " p-4 rounded-2xl"}>
            <p className={`text-sm font-medium ${textColor} mb-3`}>
              Choisir un service Mobile Money
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {mobileMoney.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMM(m)}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center text-sm ${selectedMM?.id === m.id
                    ? "bg-[#fde8ea] border-[#c8102e]"
                    : "bg-white/70 dark:bg-black/20 border-gray-200"
                    }`}
                >
                  <Smartphone className={m.color + " mb-1"} size={20} />
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          {/* NUMBER & AMOUNT */}
          <div className={cardBg + " p-4 rounded-2xl space-y-3"}>
            <div>
              <label className="text-xs text-gray-500">Numéro Mobile Money</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 bg-white/70 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#c8102e]/50"
                placeholder="+243..."
                value={walletNumber}
                onChange={(e) => setWalletNumber(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs text-gray-500">Montant à déposer (CDF)</label>
              <input
                type="number"
                className="w-full mt-1 px-3 py-2 bg-white/70 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#c8102e]/50"
                placeholder="Ex : 20000"
                value={walletAmount}
                onChange={(e) => setWalletAmount(e.target.value)}
              />
            </div>
          </div>

          {/* ACCOUNT SELECTION */}
          <div className={cardBg + " p-4 rounded-2xl space-y-3"}>
            <p className="text-sm font-medium text-gray-700">Compte à créditer</p>

            {accountsMock.map((acc) => (
              <button
                key={acc.id}
                onClick={() => setAccountId(acc.id)}
                className={`w-full p-3 rounded-xl border text-left ${accountId === acc.id
                  ? "bg-[#fde8ea] border-[#c8102e]"
                  : "bg-white/70 dark:bg-black/20 border-gray-200"
                  }`}
              >
                <p className="font-semibold text-gray-800 dark:text-white">
                  {acc.name}
                </p>
                <p className="text-xs text-gray-500">{acc.number}</p>
              </button>
            ))}
          </div>

          {/* BTN NEXT */}
          <div className="flex justify-end">
            <button
              disabled={!isWalletValid}
              onClick={() => setStep(2)}
              className="px-5 py-2.5 rounded-lg bg-[#c8102e] text-white text-sm font-semibold flex items-center gap-2 disabled:opacity-40"
            >
              Continuer <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* ========================== */}
      {/* STEP 2 — OTP FOR BOTH */}
      {/* ========================== */}
      {step === 2 && (
        <div className="space-y-6">
          <div className={cardBg + " p-4 rounded-2xl text-sm"}>
            <p className="text-xs font-semibold text-gray-400 uppercase">
              Vérification OTP
            </p>
            <p className={`mt-1 ${textColor}`}>
              Un code de confirmation a été envoyé sur votre numéro.
            </p>

            <input
              type="text"
              maxLength={6}
              className="mt-4 w-full text-center tracking-[0.4em] text-lg font-bold px-3 py-2 rounded-lg border bg-white/70 border-gray-300 focus:ring-2 focus:ring-[#c8102e]/50"
              placeholder="••••••"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            />

            <button
              disabled={isSubmitting}
              onClick={handleConfirm}
              className="mt-4 w-full px-5 py-2.5 rounded-lg bg-[#c8102e] text-white text-sm font-semibold hover:bg-[#a40d24] disabled:opacity-40"
            >
              {isSubmitting ? "Validation..." : "Valider la recharge"}
            </button>
          </div>

          <div className={cardBg + " p-4 rounded-xl flex items-start gap-3"}>
            <ShieldCheck size={20} className="text-emerald-500 mt-0.5" />
            <p className={`text-sm ${textColor}`}>
              Les transactions sont sécurisées par un code OTP et un chiffrement renforcé.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Topup;
