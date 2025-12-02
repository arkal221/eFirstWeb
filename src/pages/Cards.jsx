// src/pages/Cards.jsx
import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import {
    Eye,
    EyeOff,
    Lock,
    Unlock,
    Plus,
    ShieldCheck,
    ArrowLeft,
} from "lucide-react";
import slantedGradient from "../assets/slanted-gradient.svg";

const cardsMock = [
    {
        id: 1,
        holder: "ARNOLD KALUNDA",
        number: "5422542267890891",
        expire: "07/28",
        type: "Visa",
        currency: "USD",
        status: "ACTIVE",
        main: true,
    },
    {
        id: 2,
        holder: "ARNOLD KALUNDA",
        number: "5532112288229900",
        expire: "09/27",
        type: "MasterCard",
        currency: "CDF",
        status: "ACTIVE",
        main: false,
    },
    {
        id: 3,
        holder: "ARNOLD KALUNDA",
        number: "4988112277224455",
        expire: "02/26",
        type: "Virtual",
        currency: "USD",
        status: "BLOCKED",
        main: false,
    },
];

const maskCardNumber = (num, visible) => {
    if (visible) return num.replace(/(.{4})/g, "$1 ").trim();
    const last4 = num.slice(-4);
    return `•••• •••• •••• ${last4}`;
};

const Cards = ({ darkMode = false }) => {

    const navigate = useNavigate();

    const [showNumber, setShowNumber] = useState(false);
    const [activeTab, setActiveTab] = useState("PHYSICAL");
    const [hoveredId, setHoveredId] = useState(null);

    const titleColor = darkMode ? "text-white" : "text-gray-900";
    const textColor = darkMode ? "text-gray-300" : "text-gray-600";

    const cardBase =
        "relative rounded-3xl p-6 text-white w-72 h-44 flex flex-col justify-between shadow-xl overflow-hidden cursor-pointer transition-transform duration-500";

    const filteredCards = cardsMock.filter((c) => {
        if (activeTab === "PHYSICAL") return c.type !== "Virtual";
        if (activeTab === "VIRTUAL") return c.type === "Virtual";
        return true;
    });

    const masterTabs = [
        { id: "PHYSICAL", label: "Mes cartes" },
        { id: "VIRTUAL", label: "Cartes virtuelles" },
        { id: "MANAGE", label: "Gestion" },
    ];

    const getRotationForIndex = (index) => {
        const mod = index % 3;
        if (mod === 0) return -5;
        if (mod === 1) return 3;
        return -2;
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
                    <h2 className={`text-3xl font-bold ${titleColor}`}>Cartes bancaires</h2>
                    <p className={`mt-1 text-sm ${textColor}`}>
                        Consultez vos cartes, créez des cartes virtuelles et gérez la sécurité.
                    </p>
                </div>
            </div>

            {/* TABS */}
            <div className="flex items-center gap-2">
                {masterTabs.map((t) => (
                    <button
                        key={t.id}
                        onClick={() => setActiveTab(t.id)}
                        className={`px-4 py-2 text-sm rounded-full border ${activeTab === t.id
                            ? "bg-[#c8102e] text-white border-[#c8102e]"
                            : "bg-white/60 dark:bg-black/20 border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-white/80"
                            }`}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {/* SECTION 1 – MES CARTES (effet 3D) */}
            {activeTab === "PHYSICAL" && (
                <>
                    {/* Show / Hide Button */}
                    <div className="flex justify-end">
                        <button
                            onClick={() => setShowNumber(!showNumber)}
                            className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-white/60 dark:bg-black/20 border border-gray-300 dark:border-white/10"
                        >
                            {showNumber ? <EyeOff size={16} /> : <Eye size={16} />}
                            {showNumber ? "Masquer numéros" : "Afficher numéros"}
                        </button>
                    </div>

                    {/* CARDS CAROUSEL 3D STYLE */}
                    <div className="overflow-x-auto pb-4">
                        <div className="flex gap-[-40px] md:gap-[-60px] pl-2">
                            {filteredCards.map((card, index) => {
                                const isHovered = hoveredId === card.id;
                                const rotation = getRotationForIndex(index);

                                return (
                                    <div
                                        key={card.id}
                                        className="pr-6 last:pr-0"
                                        style={{ zIndex: isHovered ? 30 : 10 - index }}
                                    >
                                        <div
                                            className={`${cardBase} ${card.status === "BLOCKED"
                                                ? "bg-gray-500"
                                                : card.currency === "USD"
                                                    ? "bg-gradient-to-tr from-[#c8102e] to-black"
                                                    : "bg-gradient-to-tr from-black to-[#c8102e]"
                                                }`}
                                            onMouseEnter={() => setHoveredId(card.id)}
                                            onMouseLeave={() => setHoveredId(null)}
                                            style={{
                                                transform: isHovered
                                                    ? "translateY(-14px) scale(1.07)"
                                                    : `perspective(1000px) rotate(${rotation}deg)`,
                                                boxShadow: isHovered
                                                    ? "0 30px 60px rgba(0,0,0,0.5)"
                                                    : "0 18px 35px rgba(0,0,0,0.35)",
                                            }}
                                        >
                                            {/* Décor slanted */}
                                            <img
                                                src={slantedGradient}
                                                alt=""
                                                className="absolute inset-0 w-full h-full opacity-55"
                                            />

                                            {/* HEADER */}
                                            <div className="flex items-center justify-between relative z-10">
                                                <p className="font-medium text-sm opacity-85">
                                                    {card.type}
                                                </p>
                                                {card.main && (
                                                    <span className="text-[10px] bg-white/35 px-2 py-0.5 rounded-full">
                                                        PRINCIPALE
                                                    </span>
                                                )}
                                            </div>

                                            {/* NUMBER */}
                                            <p className="text-xl tracking-[0.25em] font-mono relative z-10">
                                                {maskCardNumber(card.number, showNumber)}
                                            </p>

                                            {/* FOOTER */}
                                            <div className="flex items-center justify-between text-sm relative z-10">
                                                <div>
                                                    <p className="text-xs opacity-70">Titulaire</p>
                                                    <p className="font-semibold">{card.holder}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xs opacity-70">Expire</p>
                                                    <p className="font-semibold">{card.expire}</p>
                                                    <p className="mt-1 text-[11px] opacity-80">
                                                        {card.currency}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}

            {/* SECTION 2 – CARTES VIRTUELLES (aperçu) */}
            {activeTab === "VIRTUAL" && (
                <>
                    <div className="flex justify-between items-center">
                        <p className={`text-sm ${textColor}`}>
                            Gérez vos cartes virtuelles pour les paiements en ligne.
                        </p>
                        <button
                            onClick={() => navigate('/services/cards/virtual-cards')}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c8102e] text-white text-sm hover:bg-[#a40d24]"
                            type="button"
                        >
                            <Plus size={16} /> Gestion de cartes virtuelles
                        </button>
                    </div>

                    <div className="overflow-x-auto pb-4 mt-4">
                        <div className="flex gap-4">
                            {filteredCards.map((card) => (
                                <div
                                    key={card.id}
                                    className={`${cardBase} bg-gradient-to-r from-black to-[#c8102e] w-72`}
                                    style={{
                                        transform: "translateY(0px)",
                                        boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
                                    }}
                                >
                                    <img
                                        src={slantedGradient}
                                        alt=""
                                        className="absolute inset-0 w-full h-full opacity-45"
                                    />

                                    <p className="font-medium opacity-85 text-sm relative z-10">
                                        Carte virtuelle
                                    </p>

                                    <p className="font-mono text-xl tracking-[0.25em] relative z-10">
                                        {maskCardNumber(card.number, showNumber)}
                                    </p>

                                    <div className="flex items-center justify-between text-sm relative z-10">
                                        <div>
                                            <p className="text-xs opacity-70">Titulaire</p>
                                            <p className="font-semibold">{card.holder}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs opacity-70">Expire</p>
                                            <p className="font-semibold">{card.expire}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {filteredCards.length === 0 && (
                                <div className="text-gray-500 text-sm p-4">
                                    Aucune carte virtuelle pour le moment.
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}

            {/* SECTION 3 – GESTION DE SÉCURITÉ */}
            {activeTab === "MANAGE" && (
                <div className="space-y-4">
                    <div
                        className={`rounded-2xl p-5 ${darkMode
                            ? "bg-black/30 border border-white/10"
                            : "bg-white/70 border border-gray-200"
                            }`}
                    >
                        <h3 className={`text-lg font-semibold ${titleColor}`}>
                            Gestion de la sécurité
                        </h3>
                        <p className={`text-sm ${textColor} mt-1`}>
                            Activez, bloquez ou gérez les limites de vos cartes bancaires.
                        </p>

                        <div className="mt-4 space-y-3">
                            {cardsMock.map((card) => (
                                <div
                                    key={card.id}
                                    className="flex items-center justify-between p-3 rounded-xl bg-white/60 dark:bg-black/20 border border-gray-200 dark:border-white/10"
                                >
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {card.type} •••• {card.number.slice(-4)}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {card.holder} · {card.currency}
                                        </p>
                                    </div>

                                    {card.status === "ACTIVE" ? (
                                        <button
                                            type="button"
                                            className="flex items-center gap-1 text-sm bg-red-50 px-3 py-1.5 rounded-lg text-[#c8102e] border border-red-200 hover:bg-red-100"
                                        >
                                            <Lock size={16} /> Bloquer
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            className="flex items-center gap-1 text-sm bg-emerald-50 px-3 py-1.5 rounded-lg text-emerald-600 border border-emerald-200 hover:bg-emerald-100"
                                        >
                                            <Unlock size={16} /> Débloquer
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div
                        className={`rounded-xl p-4 flex items-start gap-3 ${darkMode
                            ? "bg-black/30 border border-white/10"
                            : "bg-white/70 border border-gray-200"
                            }`}
                    >
                        <ShieldCheck size={20} className="text-emerald-500 mt-0.5" />
                        <p className={`text-sm ${textColor}`}>
                            Vos cartes sont surveillées en permanence par des systèmes
                            anti-fraude. En cas de doute, bloquez immédiatement la carte
                            concernée depuis cet écran.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cards;
