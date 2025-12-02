// src/pages/Payments.jsx
import React, { useMemo, useState } from "react";
import {
  Smartphone,
  Home,
  Tv,
  GraduationCap,
  ShoppingBag,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const paymentsMock = [
  {
    id: 1,
    date: "2025-11-21 09:32",
    label: "Facture électricité SNEL",
    amount: -45000,
    currency: "CDF",
    status: "Terminé",
    category: "Électricité",
  },
  {
    id: 2,
    date: "2025-11-19 18:10",
    label: "Abonnement Canal+",
    amount: -35,
    currency: "USD",
    status: "Terminé",
    category: "TV & Internet",
  },
  {
    id: 3,
    date: "2025-11-18 11:45",
    label: "Frais scolaires Lycée Moderne",
    amount: -250000,
    currency: "CDF",
    status: "Terminé",
    category: "Scolarité",
  },
];

const billersMock = [
  {
    id: 1,
    name: "SNEL",
    category: "Électricité",
    hint: "Référence compteur",
    icon: Home,
  },
  {
    id: 2,
    name: "REGIDESO",
    category: "Eau",
    hint: "Numéro abonnement",
    icon: Home,
  },
  {
    id: 3,
    name: "Canal+",
    category: "TV & Internet",
    hint: "Numéro d’abonné",
    icon: Tv,
  },
  {
    id: 4,
    name: "Vodacom / Airtel / Orange",
    category: "Mobile",
    hint: "Numéro de téléphone",
    icon: Smartphone,
  },
  {
    id: 5,
    name: "Université / École",
    category: "Scolarité",
    hint: "Matricule / Référence élève",
    icon: GraduationCap,
  },
  {
    id: 6,
    name: "Marchand / Boutique",
    category: "Marchand",
    hint: "Référence facture / commande",
    icon: ShoppingBag,
  },
];

const formatCurrency = (amount, currency) => {
  try {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: currency || "USD",
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${amount?.toFixed(2) ?? amount} ${currency || ""}`;
  }
};

const Payments = ({ darkMode = false }) => {
  const navigate = useNavigate();

  const [showAmounts, setShowAmounts] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("TOUS");
  const [selectedBillerId, setSelectedBillerId] = useState(null);

  const [customerRef, setCustomerRef] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("CDF");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [successInfo, setSuccessInfo] = useState(null);

  const cardBg = darkMode
    ? "bg-black/40 border border-white/10 backdrop-blur-xl"
    : "bg-white/80 border border-gray-200 backdrop-blur-xl";

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textColor = darkMode ? "text-gray-300" : "text-gray-600";

  const filteredBillers = useMemo(() => {
    if (categoryFilter === "TOUS") return billersMock;
    return billersMock.filter((b) => b.category === categoryFilter);
  }, [categoryFilter]);

  const totals = useMemo(() => {
    let totalCDF = 0;
    let totalUSD = 0;

    paymentsMock.forEach((p) => {
      const val = Math.abs(p.amount);
      if (p.currency === "CDF") totalCDF += val;
      else totalUSD += val;
    });

    return { totalCDF, totalUSD, count: paymentsMock.length };
  }, []);

  const selectedBiller = billersMock.find((b) => b.id === selectedBillerId) || null;

  const estimatedFees = useMemo(() => {
    const m = Number(amount) || 0;
    if (m <= 0) return 0;
    // Exemple simple : 0.5% min 500 CDF ou 0.5 USD
    if (currency === "CDF") {
      return Math.max(m * 0.005, 500);
    }
    return Math.max(m * 0.005, 0.5);
  }, [amount, currency]);

  const totalDebit = useMemo(() => {
    const m = Number(amount) || 0;
    return m + estimatedFees;
  }, [amount, estimatedFees]);

  const handlePay = () => {
    if (!selectedBiller) {
      setError("Veuillez sélectionner un service / fournisseur.");
      return;
    }
    const m = Number(amount);
    if (!amount || isNaN(m) || m <= 0) {
      setError("Veuillez saisir un montant valide.");
      return;
    }
    if (!customerRef.trim()) {
      setError("Veuillez saisir la référence client / contrat.");
      return;
    }

    setError("");
    setIsPaying(true);

    setTimeout(() => {
      setIsPaying(false);
      const ref = "PAY-" + Date.now().toString().slice(-8);
      setSuccessInfo({
        reference: ref,
        date: new Date().toLocaleString("fr-FR"),
        biller: selectedBiller.name,
        category: selectedBiller.category,
        amount: Number(amount),
        currency,
      });

      // reset léger (on laisse biller sélectionné)
      // setAmount("");
      // setCustomerRef("");
      // setDescription("");
    }, 900);
  };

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
            <h2 className={`text-3xl font-bold ${titleColor}`}>Paiements</h2>
            <p className={`mt-1 text-sm ${textColor}`}>
              Payez vos factures, abonnements, frais scolaires et marchands en toute sécurité.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowAmounts((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-white"
          >
            {showAmounts ? <EyeOffIcon /> : <EyeIcon />}
            {showAmounts ? "Masquer montants" : "Afficher montants"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/transactions")}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-white"
          >
            Voir l&apos;historique
          </button>
        </div>
      </div>

      {/* BANNIÈRE SUCCÈS */}
      {successInfo && (
        <div
          className={`${cardBg} border-emerald-400/60 bg-emerald-50/80 dark:bg-emerald-900/20 px-4 py-3 rounded-2xl flex items-center gap-3`}
        >
          <div className="w-9 h-9 rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center animate-bounce">
            <CheckCircle2 size={20} />
          </div>
          <div className="text-sm">
            <p className="font-semibold text-emerald-700 dark:text-emerald-300">
              Paiement effectué avec succès
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5">
              Réf. {successInfo.reference} • {successInfo.biller} •{" "}
              {formatCurrency(successInfo.amount, successInfo.currency)}
            </p>
          </div>
        </div>
      )}

      {/* ERREUR */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`${cardBg} p-4 rounded-2xl shadow-sm`}>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Total payé (CDF)
          </p>
          <p className="mt-2 text-xl font-bold text-[#c8102e]">
            {showAmounts ? `- ${formatCurrency(totals.totalCDF, "CDF")}` : "••••••"}
          </p>
        </div>
        <div className={`${cardBg} p-4 rounded-2xl shadow-sm`}>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Total payé (USD)
          </p>
          <p className="mt-2 text-xl font-bold text-emerald-600">
            {showAmounts ? `- ${formatCurrency(totals.totalUSD, "USD")}` : "••••••"}
          </p>
        </div>
        <div className={`${cardBg} p-4 rounded-2xl shadow-sm`}>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Nombre de paiements
          </p>
          <p className={`mt-2 text-xl font-bold ${titleColor}`}>
            {totals.count}
          </p>
        </div>
      </div>

      {/* ZONE PRINCIPALE : FORM + RÉSUMÉ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FORMULAIRE PAIEMENT */}
        <div className="lg:col-span-2 space-y-4">
          {/* Catégories */}
          <div className={`${cardBg} p-4 rounded-2xl shadow-sm`}>
            <p className={`text-sm font-medium mb-3 ${titleColor}`}>
              Choisissez le type de paiement
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                "TOUS",
                "Électricité",
                "Eau",
                "TV & Internet",
                "Mobile",
                "Scolarité",
                "Marchand",
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-full border ${categoryFilter === cat
                    ? "bg-[#c8102e] text-white border-[#c8102e]"
                    : "border-gray-300 text-gray-700 bg-white/70 hover:bg-gray-100"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Liste des services / facturiers */}
          <div className={`${cardBg} p-4 rounded-2xl shadow-sm`}>
            <p className={`text-sm font-medium mb-3 ${titleColor}`}>
              Sélectionnez un service / fournisseur
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredBillers.map((b) => {
                const Icon = b.icon;
                const active = b.id === selectedBillerId;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setSelectedBillerId(b.id);
                      setError("");
                    }}
                    className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition ${active
                      ? "border-[#c8102e] bg-[#fde8ea]/80"
                      : "border-gray-200 bg-white/80 hover:border-[#f199a6] hover:bg-[#fde8ea]/60"
                      }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#c8102e]/15 text-[#c8102e] flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{b.name}</p>
                      <p className="text-[11px] text-gray-500">{b.category}</p>
                    </div>
                  </button>
                );
              })}
              {filteredBillers.length === 0 && (
                <div className="col-span-full text-xs text-gray-500">
                  Aucun service dans cette catégorie.
                </div>
              )}
            </div>
          </div>

          {/* Référence + Montant */}
          <div className={`${cardBg} p-4 rounded-2xl shadow-sm space-y-4`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Référence client / contrat
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 bg-white/85 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                  value={customerRef}
                  onChange={(e) => setCustomerRef(e.target.value)}
                  placeholder={
                    selectedBiller
                      ? selectedBiller.hint
                      : "Ex : N° compteur, N° abonné..."
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Montant
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="w-full rounded-lg border border-gray-300 bg-white/85 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0,00"
                  />
                  <select
                    className="w-24 rounded-lg border border-gray-300 bg-white/85 px-2 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                  >
                    <option value="CDF">CDF</option>
                    <option value="USD">USD</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Description (facultatif)
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-gray-300 bg-white/85 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ex : Facture électricité Novembre, abonnement TV..."
              />
            </div>
          </div>
        </div>

        {/* RÉSUMÉ & PAIEMENT */}
        <div className="space-y-4">
          <div className={`${cardBg} p-4 rounded-2xl shadow-sm text-sm`}>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Résumé du paiement
            </p>

            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Service</span>
                <span className="font-medium text-gray-800">
                  {selectedBiller ? selectedBiller.category : "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Fournisseur</span>
                <span className="font-medium text-gray-800">
                  {selectedBiller ? selectedBiller.name : "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Référence</span>
                <span className="font-medium text-gray-800">
                  {customerRef || "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Montant</span>
                <span className="font-semibold text-gray-900">
                  {amount
                    ? formatCurrency(Number(amount), currency)
                    : "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Frais estimés</span>
                <span className="font-semibold text-gray-900">
                  {formatCurrency(estimatedFees, currency)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 mt-2">
                <span className="text-gray-700 font-semibold">
                  Total à débiter
                </span>
                <span className="font-bold text-[#c8102e]">
                  {formatCurrency(totalDebit, currency)}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={isPaying}
              onClick={handlePay}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#a40d24] disabled:opacity-70"
            >
              {isPaying ? "Traitement en cours..." : "Payer maintenant"}
            </button>
          </div>

          <div
            className={`${cardBg} p-4 rounded-2xl shadow-sm text-[11px] text-gray-600 dark:text-gray-300`}
          >
            <div className="flex items-start gap-2">
              <ShieldCheck size={16} className="mt-0.5 text-emerald-500" />
              <p>
                Vos paiements sont sécurisés. Certaines opérations peuvent être
                soumises à des contrôles supplémentaires ou à une validation OTP
                selon le montant ou le type de service.
              </p>
            </div>
          </div>

          {/* Paiements récents */}
          <div className={`${cardBg} p-4 rounded-2xl shadow-sm text-xs`}>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Paiements récents
            </p>
            <div className="space-y-2">
              {paymentsMock.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between text-[11px]"
                >
                  <div>
                    <p className="font-medium text-gray-800">{p.label}</p>
                    <p className="text-gray-500">{p.date}</p>
                  </div>
                  <p className="font-semibold text-[#c8102e]">
                    - {formatCurrency(Math.abs(p.amount), p.currency)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Petits wrappers pour Eye / EyeOff pour éviter les imports manquants
   si jamais tu les as déjà ailleurs, tu peux supprimer ça et importer
   directement Eye / EyeOff depuis lucide-react. */
const EyeIcon = () => (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a18.49 18.49 0 0 1-2.26 3.26" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

export default Payments;
