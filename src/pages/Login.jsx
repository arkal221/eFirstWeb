// src/pages/Login.jsx
import React, { useEffect, useState } from 'react';
import { Lock, Mail } from 'lucide-react';
import { useNavigate, /*useLocation*/ } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = ({ darkMode = false }) => {
  const navigate = useNavigate();
  //const location = useLocation();
  const {
    isAuthenticated,
    otpRequired,
    loginError,
    startLogin,
    verifyOtp,
    loginLoading, // 👈 on récupère le loading
  } = useAuth();

  //const from = location.state?.from?.pathname || '/';
  const from = '/';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');

  // Redirection si déjà connecté
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, from, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loginLoading) return; // évite double submit

    if (!otpRequired) {
      // Étape 1 : identifiant + mot de passe
      startLogin(identifier.trim());
    } else {
      // Étape 2 : saisie OTP
      verifyOtp(otpCode.trim());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Petit header / branding */}
        <div className="mb-6 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c8102e] mb-2">
            Afriland Bank CD
          </p>
          <h1
            className={
              'text-2xl font-bold ' +
              (darkMode ? 'text-white' : 'text-gray-900')
            }
          >
            Accès à votre espace en ligne
          </h1>
          <p
            className={
              'mt-1 text-xs ' +
              (darkMode ? 'text-gray-400' : 'text-gray-600')
            }
          >
            Connectez-vous pour gérer vos comptes, cartes, prêts et services.
          </p>
        </div>

        <div
          className={
            'rounded-3xl shadow-2xl border p-6 sm:p-8 backdrop-blur-xl ' +
            (darkMode
              ? 'bg-slate-900/80 border-white/10 text-white'
              : 'bg-white/95 border-gray-200 text-gray-900')
          }
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-[#c8102e] flex items-center justify-center">
              <Lock className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">Connexion eFirst</h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Accédez à votre espace bancaire sécurisé.
              </p>
            </div>
          </div>

          {/* Message d’erreur login / OTP */}
          {loginError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50/80 px-3 py-2 text-xs text-red-700">
              {loginError}
            </div>
          )}

          {/* Formulaire */}
          {!otpRequired ? (
            // ÉTAPE 1 : identifiant + mot de passe
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Identifiant */}
              <div>
                <label className="block text-xs font-medium mb-1">
                  Numéro contrat / E-mail
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                    <Mail size={16} />
                  </span>
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className={
                      'w-full rounded-lg border px-9 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 ' +
                      (darkMode
                        ? 'bg-slate-900/60 border-white/15 text-white'
                        : 'bg-white border-gray-300 text-gray-900')
                    }
                    placeholder="0151875"
                  />
                </div>
              </div>

              {/* Mot de passe */}
              <div>
                <label className="block text-xs font-medium mb-1">
                  Mot de passe
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={
                      'w-full rounded-lg border px-9 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 ' +
                      (darkMode
                        ? 'bg-slate-900/60 border-white/15 text-white'
                        : 'bg-white border-gray-300 text-gray-900')
                    }
                    placeholder="Votre mot de passe"
                  />
                </div>
                <div className="mt-1 text-right">
                  <button
                    type="button"
                    className="text-[11px] text-[#c8102e] hover:text-[#a40d24]"
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
              </div>

              {/* Bouton */}
              <button
                type="submit"
                disabled={loginLoading}
                className={
                  'w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white ' +
                  (loginLoading
                    ? 'bg-[#c8102e]/80 cursor-not-allowed'
                    : 'bg-[#c8102e] hover:bg-[#a40d24]')
                }
              >
                {loginLoading ? (
                  <>
                    <span className="h-4 w-4 border-2 border-white/70 border-t-transparent rounded-full animate-spin" />
                    <span>Connexion en cours...</span>
                  </>
                ) : (
                  'Se connecter'
                )}
              </button>
            </form>
          ) : (
            // ÉTAPE 2 : OTP
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Pour des raisons de sécurité, nous devons vérifier ce nouvel
                appareil. Saisissez le code OTP à 6 chiffres envoyé (simulation).
              </p>

              <div>
                <label className="block text-xs font-medium mb-1">
                  Code OTP
                </label>
                <input
                  type="text"
                  maxLength={6}
                  inputMode="numeric"
                  value={otpCode}
                  onChange={(e) =>
                    setOtpCode(e.target.value.replace(/\D/g, ''))
                  }
                  className={
                    'w-full rounded-lg border px-4 py-2 text-center text-lg tracking-[0.4em] font-semibold focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 ' +
                    (darkMode
                      ? 'bg-slate-900/60 border-white/15 text-white'
                      : 'bg-white border-gray-300 text-gray-900')
                  }
                  placeholder="••••••"
                />
                <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                  (Pour l’instant, le code de test est <span className="font-mono">123456</span> ou celui affiché dans la console.)
                </p>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className={
                  'w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white ' +
                  (loginLoading
                    ? 'bg-[#c8102e]/80 cursor-not-allowed'
                    : 'bg-[#c8102e] hover:bg-[#a40d24]')
                }
              >
                {loginLoading ? (
                  <>
                    <span className="h-4 w-4 border-2 border-white/70 border-t-transparent rounded-full animate-spin" />
                    <span>Validation en cours...</span>
                  </>
                ) : (
                  'Valider le code'
                )}
              </button>
            </form>
          )}

          <p className="mt-4 text-[11px] text-gray-500 dark:text-gray-400 text-center">
            Afriland First Bank CD – Accès sécurisé à votre banque en ligne.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
