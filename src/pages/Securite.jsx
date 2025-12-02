import React from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Lock, AlertTriangle, EyeOff, ArrowLeft } from "lucide-react";

const Securite = ({ darkMode = false }) => {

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
                        <h2 className={`text-3xl font-bold ${titleColor}`}>Sécurité</h2>
                        <p className={`mt-1 text-sm ${textColor}`}>
                            Protégez vos comptes et vos données grâce aux bonnes pratiques de
                            sécurité eFirst.
                        </p>
                    </div>
                </div>
            </div>

            {/* BLOCS SÉCURITÉ */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-[#e0f8f0] text-emerald-600 flex items-center justify-center">
                            <ShieldCheck size={20} />
                        </div>
                        <p className={`text-sm font-semibold ${titleColor}`}>
                            Authentification renforcée
                        </p>
                    </div>
                    <p className={`text-xs ${textColor}`}>
                        Connexion par mot de passe fort, code SMS, empreinte ou Face ID,
                        selon votre appareil.
                    </p>
                </div>

                <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                            <AlertTriangle size={20} />
                        </div>
                        <p className={`text-sm font-semibold ${titleColor}`}>
                            Vigilance anti-fraude
                        </p>
                    </div>
                    <p className={`text-xs ${textColor}`}>
                        eFirst ne vous demandera jamais votre code PIN ou vos mots de passe
                        par e‑mail, SMS ou téléphone.
                    </p>
                </div>

                <div className={`rounded-2xl p-4 border shadow-sm ${cardBg}`}>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-[#f0f5ff] text-[#4b6bfb] flex items-center justify-center">
                            <Lock size={20} />
                        </div>
                        <p className={`text-sm font-semibold ${titleColor}`}>
                            Données chiffrées
                        </p>
                    </div>
                    <p className={`text-xs ${textColor}`}>
                        Les échanges entre votre appareil et la banque sont sécurisés par
                        des protocoles de chiffrement avancés.
                    </p>
                </div>
            </div>

            {/* CONSEILS PRATIQUES */}
            <div className={`rounded-2xl p-5 border shadow-sm ${cardBg}`}>
                <div className="flex items-center gap-2 mb-3">
                    <EyeOff size={16} className="text-[#c8102e]" />
                    <h3 className={`text-base font-semibold ${titleColor}`}>
                        Bons réflexes au quotidien
                    </h3>
                </div>
                <ul className="space-y-2 text-sm">
                    <li className={textColor}>
                        • Changez régulièrement votre mot de passe et ne le réutilisez pas
                        sur d&apos;autres sites.
                    </li>
                    <li className={textColor}>
                        • Vérifiez toujours l&apos;adresse du site eFirst avant de saisir vos
                        identifiants.
                    </li>
                    <li className={textColor}>
                        • En cas de doute (SMS, mail suspect), contactez immédiatement le
                        service client.
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Securite;
