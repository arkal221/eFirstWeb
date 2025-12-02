import React from "react";
import { useNavigate } from "react-router-dom";
import { Smartphone, MonitorSmartphone, Globe2, Wifi, ArrowLeft } from "lucide-react";

const BanqueDistance = ({ darkMode = false }) => {

    const navigate = useNavigate();

    const titleColor = darkMode ? "text-white" : "text-gray-900";
    const textColor = darkMode ? "text-gray-300" : "text-gray-600";
    const cardBg = darkMode
        ? "bg-black/40 border-white/10"
        : "bg-white/80 border-gray-200";

    return (
        <div className="space-y-8">
            {/* HEADER */}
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
                        <h2 className={`text-3xl font-bold ${titleColor}`}>Banque à distance</h2>
                        <p className={`mt-1 text-sm ${textColor}`}>
                            Gérez vos comptes où que vous soyez grâce aux solutions digitales eFirst.
                        </p>
                    </div>
                </div>
            </div>

            {/* CANAUX DIGITAUX */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#e9f5ff] text-[#0b63ce] flex items-center justify-center">
                            <Smartphone size={20} />
                        </div>
                        <div>
                            <p className={`text-sm font-semibold ${titleColor}`}>
                                Application mobile
                            </p>
                            <p className={`text-xs ${textColor}`}>
                                Consultez vos comptes, effectuez vos virements et paiements.
                            </p>
                        </div>
                    </div>
                    <p className="mt-3 text-[11px] text-gray-500">
                        Disponible sur Android et iOS. Connexion sécurisée par code,
                        empreinte ou Face ID.
                    </p>
                </div>

                <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#f0f5ff] text-[#4b6bfb] flex items-center justify-center">
                            <MonitorSmartphone size={20} />
                        </div>
                        <div>
                            <p className={`text-sm font-semibold ${titleColor}`}>
                                eBanking web
                            </p>
                            <p className={`text-xs ${textColor}`}>
                                Accédez à vos comptes depuis un ordinateur, en toute sécurité.
                            </p>
                        </div>
                    </div>
                    <p className="mt-3 text-[11px] text-gray-500">
                        Idéal pour consulter vos historiques détaillés et télécharger vos
                        relevés.
                    </p>
                </div>

                <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                            <Globe2 size={20} />
                        </div>
                        <div>
                            <p className={`text-sm font-semibold ${titleColor}`}>
                                Services USSD / SMS
                            </p>
                            <p className={`text-xs ${textColor}`}>
                                Accès simplifié à vos soldes et opérations de base sans internet.
                            </p>
                        </div>
                    </div>
                    <p className="mt-3 text-[11px] text-gray-500">
                        Composez *123# depuis votre mobile pour accéder au menu USSD
                        (exemple).
                    </p>
                </div>
            </div>

            {/* CONSEILS */}
            <div className={`rounded-2xl p-5 border shadow-sm ${cardBg}`}>
                <div className="flex items-center gap-2 mb-3">
                    <Wifi size={16} className="text-[#c8102e]" />
                    <h3 className={`text-base font-semibold ${titleColor}`}>
                        Conseils d&apos;utilisation
                    </h3>
                </div>
                <ul className="space-y-2 text-sm">
                    <li className={textColor}>• Mettez régulièrement à jour votre application.</li>
                    <li className={textColor}>
                        • Évitez d&apos;utiliser le Wi‑Fi public pour vos opérations sensibles.
                    </li>
                    <li className={textColor}>
                        • Ne partagez jamais vos identifiants ou codes de sécurité.
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default BanqueDistance;
