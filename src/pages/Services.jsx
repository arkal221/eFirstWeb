// src/pages/Services.jsx
import React from "react";
import {
  ArrowRightLeft,
  Send,
  WalletCards,
  Smartphone,
  ShieldCheck,
  PhoneCall,
  HandCoins,
  FileSpreadsheet,
  CreditCard,
} from "lucide-react";

const Services = ({ darkMode = false }) => {
  const cardBg = darkMode
    ? "bg-black/30 border border-white/10 backdrop-blur-xl"
    : "bg-white/70 border border-gray-200 backdrop-blur-xl";

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textColor = darkMode ? "text-gray-300" : "text-gray-600";

  // LISTE DES SERVICES
  const mainServices = [
    {
      name: "Virements",
      icon: ArrowRightLeft,
      desc: "Envoyez de l’argent vers vos comptes ou vers un bénéficiaire.",
      path: "/transfers",
    },
    {
      name: "Paiements",
      icon: Send,
      desc: "Payez vos factures, achats et services rapidement.",
      path: "/services/payments",
    },
    {
      name: "Recharger",
      icon: WalletCards,
      desc: "Rechargez votre mobile money ou portefeuille électronique.",
      path: "/services/topup",
    },
  ];

  const otherServices = [
    {
      name: "Prêts & crédits",
      icon: HandCoins,
      desc: "Demandez un prêt ou vérifiez votre éligibilité.",
      path: "/services/loans",
    },
    {
      name: "Cartes bancaires",
      icon: CreditCard,
      desc: "Gérez vos cartes, limites et options de sécurité.",
      path: "/services/cards",
    },
    {
      name: "Service client",
      icon: PhoneCall,
      desc: "Contactez le support ou discutez avec un conseiller.",
      path: "/services/support",
    },
    {
      name: "Banque à distance",
      icon: Smartphone,
      desc: "Activez et gérez vos services digitaux.",
      path: "/services/digital-banking",
    },
    {
      name: "Sécurité",
      icon: ShieldCheck,
      desc: "Contrôlez l’accès, notifications et sécurité du compte.",
      path: "/services/security",
    },
    {
      name: "Relevés & documents",
      icon: FileSpreadsheet,
      desc: "Téléchargez vos relevés bancaires et documents.",
      path: "/services/documents",
    },
  ];

  const ServiceCard = ({ name, desc, icon: Icon, path }) => (
    <button
      onClick={() => {
        if (path) window.location.href = path;
      }}
      className={`${cardBg} p-5 rounded-2xl shadow-sm transition hover:scale-[1.02] hover:border-[#c8102e]/50 hover:bg-[#fde8ea]/40`}
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#c8102e]/15 text-[#c8102e] flex items-center justify-center">
          <Icon size={24} />
        </div>
        <div className="text-left">
          <h4 className={`font-semibold text-base ${titleColor}`}>{name}</h4>
          <p className={`text-xs mt-1 ${textColor}`}>{desc}</p>
        </div>
      </div>
    </button>
  );

  return (
    <div className="space-y-10">
      {/* HEADER */}
      <div>
        <h2 className={`text-3xl font-bold ${titleColor}`}>Services</h2>
        <p className={`mt-1 text-sm ${textColor}`}>
          Retrouvez tous les services disponibles dans votre espace eFirst.
        </p>
      </div>

      {/* SECTION PRINCIPALE */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${titleColor}`}>
          Services principaux
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mainServices.map((s, i) => (
            <ServiceCard key={i} {...s} />
          ))}
        </div>
      </div>

      {/* AUTRES SERVICES */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${titleColor}`}>
          Autres services
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherServices.map((s, i) => (
            <ServiceCard key={i} {...s} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
