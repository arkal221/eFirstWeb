// src/pages/TransferSuccess.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowLeftRight, Download, Home } from 'lucide-react';

const formatCurrency = (amount, currency) => {
  try {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${amount?.toFixed(2) ?? amount} ${currency || ''}`;
  }
};

const TransferSuccess = ({ darkMode = false }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state;

  // Si quelqu’un arrive ici sans state (refresh ou URL directe)
  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-sm text-gray-500 dark:text-gray-300">
          Aucune information de transaction n&apos;a été trouvée.
        </p>
        <button
          type="button"
          onClick={() => navigate('/transactions')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a40d24]"
        >
          <ArrowLeftRight size={16} />
          Retour aux transactions
        </button>
      </div>
    );
  }

  const {
    reference,
    date,
    sourceAccount,
    transferType,
    beneficiaryName,
    beneficiaryAccount,
    beneficiaryBank,
    amount,
    currency,
    fees,
    totalDebit,
    reason,
  } = data;

  const typeLabel =
    transferType === 'INTERNE'
      ? 'Interne eFirst'
      : transferType === 'INTERBANCAIRE'
      ? 'Interbancaire'
      : 'Mobile Money';

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Animation + titre */}
      <div className="flex flex-col items-center gap-3 mt-4">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center animate-pulse">
            <CheckCircle2 className="text-emerald-500" size={40} />
          </div>
          <div className="absolute inset-0 rounded-full border border-emerald-400/40 animate-[ping_1.2s_ease-out_1]" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Transaction réussie
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-300 text-center max-w-md">
          Votre opération a été exécutée avec succès. Vous trouverez ci-dessous le détail complet de la transaction.
        </p>
      </div>

      {/* Reçu de paiement */}
      <div
        className="w-full max-w-xl rounded-2xl shadow-xl border backdrop-blur-md overflow-hidden"
        style={{
          backgroundColor: darkMode ? 'rgba(10,10,10,0.78)' : 'rgba(255,255,255,0.92)',
          borderColor: darkMode ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.05)',
        }}
      >
        {/* Bandeau rouge */}
        <div className="bg-[#c8102e] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest opacity-80">
              Reçu de transaction
            </p>
            <p className="text-sm font-semibold mt-1">
              {reference}
            </p>
          </div>
          <div className="text-right text-xs">
            <p className="opacity-80">eFirst Digital Banking</p>
            <p className="opacity-80">{date}</p>
          </div>
        </div>

        {/* Montant principal */}
        <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Montant transféré
            </p>
            <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(amount, currency)}
            </p>
            <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
              Type : <span className="font-medium">{typeLabel}</span>
            </p>
          </div>
          <div className="text-right text-xs">
            <p className="text-gray-400 dark:text-gray-500">Frais</p>
            <p className="font-semibold text-gray-800 dark:text-gray-200">
              {formatCurrency(fees, currency)}
            </p>
            <p className="mt-2 text-gray-400 dark:text-gray-500">Total débité</p>
            <p className="font-bold text-[#c8102e]">
              {formatCurrency(totalDebit, currency)}
            </p>
          </div>
        </div>

        {/* Détails compte / bénéficiaire */}
        <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-[11px] font-semibold uppercase text-gray-500 dark:text-gray-400">
              Compte débité
            </p>
            <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
              {sourceAccount?.name}
            </p>
            <p className="mt-0.5 text-gray-600 dark:text-gray-300">
              {sourceAccount?.type}
            </p>
            <p className="mt-0.5 text-gray-500 dark:text-gray-400">
              {sourceAccount?.number}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase text-gray-500 dark:text-gray-400">
              Bénéficiaire
            </p>
            <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
              {beneficiaryName}
            </p>
            <p className="mt-0.5 text-gray-600 dark:text-gray-300">
              {beneficiaryAccount}
            </p>
            {beneficiaryBank && (
              <p className="mt-0.5 text-gray-500 dark:text-gray-400">
                {beneficiaryBank}
              </p>
            )}
          </div>
        </div>

        {/* Motif + infos complémentaires */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 text-xs">
          <p className="text-[11px] font-semibold uppercase text-gray-500 dark:text-gray-400">
            Motif
          </p>
          <p className="mt-1 text-gray-700 dark:text-gray-200">
            {reason || 'Non renseigné'}
          </p>

          <p className="mt-4 text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed">
            Cette confirmation atteste que la transaction a été traitée par eFirst Bank. 
            Veuillez conserver la référence de l&apos;opération pour tout besoin de suivi ou de réclamation.
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap justify-center gap-3 mt-2">
        <button
          type="button"
          onClick={() => navigate('/transactions')}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-900/70 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <ArrowLeftRight size={16} />
          Retour aux transactions
        </button>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 rounded-lg border border-transparent px-4 py-2 text-sm font-medium text-white bg-[#c8102e] hover:bg-[#a40d24]"
        >
          <Home size={16} />
          Retour au tableau de bord
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-gray-900/70 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Download size={16} />
          Télécharger le reçu (PDF)
        </button>
      </div>
    </div>
  );
};

export default TransferSuccess;
