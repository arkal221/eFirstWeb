import React from "react";
import { useNavigate } from "react-router-dom";
import { Phone, MessageCircle, Mail, Info, ArrowLeft } from "lucide-react";

const ServiceClient = ({ darkMode = false }) => {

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
                        <h2 className={`text-3xl font-bold ${titleColor}`}>Service client</h2>
                        <p className={`mt-1 text-sm ${textColor}`}>
                            Contactez facilement un conseiller eFirst ou trouvez la réponse à vos
                            questions.
                        </p>
                    </div>
                </div>
            </div>

            {/* MOYENS DE CONTACT */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                            <Phone size={20} />
                        </div>
                        <div>
                            <p className={`text-sm font-semibold ${titleColor}`}>
                                Centre d&apos;appels
                            </p>
                            <p className={`text-xs ${textColor}`}>
                                Joignez un conseiller pour vos opérations et informations.
                            </p>
                        </div>
                    </div>
                    <div className="mt-3 text-sm">
                        <p className="font-mono text-gray-900 dark:text-gray-100">
                            +243 897 087 497
                        </p>
                        <p className="text-[11px] text-gray-500 mt-1">
                            Du lundi au vendredi, 8h00 - 18h00 (heure locale).
                        </p>
                    </div>
                </div>

                <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#e9f5ff] text-[#0b63ce] flex items-center justify-center">
                            <MessageCircle size={20} />
                        </div>
                        <div>
                            <p className={`text-sm font-semibold ${titleColor}`}>
                                Chat & messages
                            </p>
                            <p className={`text-xs ${textColor}`}>
                                Envoyez un message sécurisé depuis votre espace e-banking.
                            </p>
                        </div>
                    </div>
                    <div className="mt-3 text-sm">
                        <p className="text-[11px] text-gray-500">
                            Idéal pour les demandes non urgentes (plafonds, documents, etc.).
                        </p>
                    </div>
                </div>

                <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#f0f5ff] text-[#4b6bfb] flex items-center justify-center">
                            <Mail size={20} />
                        </div>
                        <div>
                            <p className={`text-sm font-semibold ${titleColor}`}>E-mail</p>
                            <p className={`text-xs ${textColor}`}>
                                Pour vos demandes accompagnées de pièces jointes.
                            </p>
                        </div>
                    </div>
                    <div className="mt-3 text-sm">
                        <p className="font-mono text-gray-900 dark:text-gray-100">
                            support@afrilandfirstbankcd.com
                        </p>
                        <p className="text-[11px] text-gray-500 mt-1">
                            Temps de réponse moyen : sous 24h ouvrées.
                        </p>
                    </div>
                </div>
            </div>

            {/* FAQ RAPIDE */}
            <div
                className={`rounded-2xl p-5 border shadow-sm ${cardBg}`}
            >
                <div className="flex items-center gap-2 mb-3">
                    <Info size={16} className="text-[#c8102e]" />
                    <h3 className={`text-base font-semibold ${titleColor}`}>
                        Questions fréquentes
                    </h3>
                </div>

                <ul className="space-y-2 text-sm">
                    <li className={textColor}>
                        • Comment modifier mon numéro de téléphone ou mon e-mail ?
                    </li>
                    <li className={textColor}>
                        • Que faire en cas de carte perdue ou volée ?
                    </li>
                    <li className={textColor}>
                        • Comment augmenter temporairement mon plafond de paiement ?
                    </li>
                </ul>

                <p className="mt-3 text-[11px] text-gray-500">
                    Retrouvez plus de réponses dans la rubrique Aide de l&apos;application
                    eFirst.
                </p>
            </div>
        </div>
    );
};

export default ServiceClient;
