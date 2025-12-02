// src/pages/Transactions.jsx
import React, { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Filter,
  Search,
  Download,
  Eye,
  EyeOff,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const transactionsMock = [
  {
    id: 1,
    date: '2025-11-21 09:32',
    label: 'Paiement facture électricité',
    amount: -45000,
    currency: 'CDF',
    type: 'DEBIT',
    status: 'Terminé',
    account: 'Compte courant principal',
    category: 'Factures',
  },
  {
    id: 2,
    date: '2025-11-20 18:12',
    label: 'Virement reçu salaire',
    amount: 1200,
    currency: 'USD',
    type: 'CREDIT',
    status: 'Terminé',
    account: 'Compte salaire',
    category: 'Salaire',
  },
  {
    id: 3,
    date: '2025-11-19 14:05',
    label: 'Achat supermarché',
    amount: -75.5,
    currency: 'USD',
    type: 'DEBIT',
    status: 'Terminé',
    account: 'Compte courant principal',
    category: 'Shopping',
  },
  {
    id: 4,
    date: '2025-11-18 11:20',
    label: 'Transfert vers épargne projet',
    amount: -250000,
    currency: 'CDF',
    type: 'DEBIT',
    status: 'Terminé',
    account: 'Compte courant principal',
    category: 'Épargne',
  },
  {
    id: 5,
    date: '2025-11-17 16:45',
    label: 'Intérêts épargne projet',
    amount: 35.75,
    currency: 'USD',
    type: 'CREDIT',
    status: 'Terminé',
    account: 'Compte épargne projet',
    category: 'Intérêts',
  },
  {
    id: 6,
    date: '2025-11-16 10:02',
    label: 'Retrait GAB',
    amount: -150000,
    currency: 'CDF',
    type: 'DEBIT',
    status: 'Terminé',
    account: 'Compte courant principal',
    category: 'Retrait',
  },
];

const formatCurrency = (amount, currency) => {
  try {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${Number(amount || 0).toFixed(2)} ${currency || ''}`;
  }
};

const Transactions = ({ darkMode = false }) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [showAmounts, setShowAmounts] = useState(true);
  const [quickRange, setQuickRange] = useState('7J');
  const [selectedTx, setSelectedTx] = useState(null); // transaction sélectionnée (modal)

  // Styles globaux
  const cardBg = darkMode
    ? 'bg-black/30 border border-white/10 backdrop-blur-xl shadow'
    : 'bg-white/80 border border-gray-100 backdrop-blur-xl shadow-sm';

  const chipActive = 'bg-[#c8102e] text-white border-[#c8102e]';
  const chipInactive = darkMode
    ? 'border-white/20 text-gray-200 bg-black/20 hover:bg-black/30'
    : 'border-gray-300 text-gray-600 bg-white/70 hover:bg-gray-100';

  const textMain = darkMode ? 'text-white' : 'text-gray-900';

  const filteredTransactions = useMemo(() => {
    return transactionsMock.filter((t) => {
      if (filterType !== 'ALL' && t.type !== filterType) return false;
      if (filterStatus !== 'ALL' && t.status !== filterStatus) return false;
      if (search) {
        const s = search.toLowerCase();
        if (
          !t.label.toLowerCase().includes(s) &&
          !t.account.toLowerCase().includes(s) &&
          !t.category.toLowerCase().includes(s)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [filterType, filterStatus, search]);

  const totals = useMemo(() => {
    let debitCDF = 0;
    let debitUSD = 0;
    let creditCDF = 0;
    let creditUSD = 0;

    transactionsMock.forEach((t) => {
      if (t.type === 'DEBIT') {
        if (t.currency === 'CDF') debitCDF += Math.abs(t.amount);
        else debitUSD += Math.abs(t.amount);
      } else {
        if (t.currency === 'CDF') creditCDF += t.amount;
        else creditUSD += t.amount;
      }
    });

    return { debitCDF, debitUSD, creditCDF, creditUSD };
  }, []);

  const closeModal = () => setSelectedTx(null);

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className={`text-3xl font-bold ${textMain}`}>
            Transactions
          </h2>
          <p className={darkMode ? 'mt-1 text-gray-300' : 'mt-1 text-gray-600'}>
            Suivi de vos opérations récentes, débits et crédits par compte.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* effectuer une transaction */}
          <button
            type="button"
            onClick={() => navigate('/transactions/transfers')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#a40d24]"
          >
            Faire une transaction
          </button>

          {/* Masquer montants */}
          <button
            type="button"
            onClick={() => setShowAmounts((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${cardBg}`}
          >
            {showAmounts ? <Eye size={16} /> : <EyeOff size={16} />}
            {showAmounts ? 'Masquer montants' : 'Afficher montants'}
          </button>

          {/* Export */}
          <button
            type="button"
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${cardBg}`}
          >
            <Download size={16} />
            Exporter
          </button>

          {/* Filtres avancés */}
          <button
            type="button"
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${cardBg}`}
          >
            <Filter size={16} />
            Filtres avancés
          </button>
        </div>
      </div>

      {/* BARRE DE RECHERCHE + QUICK RANGE */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Rechercher une transaction (libellé, compte, catégorie)..."
            className="w-full rounded-full border border-gray-300 bg-white/80 px-9 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/70"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className={darkMode ? 'text-gray-200' : 'text-gray-500'}>
            Période :
          </span>
          <button
            type="button"
            onClick={() => setQuickRange('7J')}
            className={`px-3 py-1 rounded-full border text-xs ${
              quickRange === '7J' ? chipActive : chipInactive
            }`}
          >
            7 derniers jours
          </button>
          <button
            type="button"
            onClick={() => setQuickRange('30J')}
            className={`px-3 py-1 rounded-full border text-xs ${
              quickRange === '30J' ? chipActive : chipInactive
            }`}
          >
            30 jours
          </button>
          <button
            type="button"
            onClick={() => setQuickRange('TOUT')}
            className={`px-3 py-1 rounded-full border text-xs ${
              quickRange === 'TOUT' ? chipActive : chipInactive
            }`}
          >
            Toute l&apos;historique
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`rounded-2xl p-4 ${cardBg}`}>
          <p className="text-xs text-gray-500 dark:text-gray-400">Total débits CDF</p>
          <p className="mt-2 text-xl font-bold text-[#c8102e]">
            {showAmounts ? `- ${formatCurrency(totals.debitCDF, 'CDF')}` : '••••••'}
          </p>
        </div>
        <div className={`rounded-2xl p-4 ${cardBg}`}>
          <p className="text-xs text-gray-500 dark:text-gray-400">Total crédits USD</p>
          <p className="mt-2 text-xl font-bold text-emerald-500">
            {showAmounts ? `+ ${formatCurrency(totals.creditUSD, 'USD')}` : '••••••'}
          </p>
        </div>
        <div className={`rounded-2xl p-4 ${cardBg}`}>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Nombre d&apos;opérations
          </p>
          <p className={`mt-2 text-xl font-bold ${textMain}`}>
            {filteredTransactions.length}
          </p>
        </div>
      </div>

      {/* FILTRES TYPE / STATUT */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 text-sm">
          <span className={darkMode ? 'text-gray-200' : 'text-gray-500'}>
            Type :
          </span>
          <button
            type="button"
            onClick={() => setFilterType('ALL')}
            className={`px-3 py-1 rounded-full border text-xs ${
              filterType === 'ALL' ? chipActive : chipInactive
            }`}
          >
            Tous
          </button>
          <button
            type="button"
            onClick={() => setFilterType('DEBIT')}
            className={`px-3 py-1 rounded-full border text-xs ${
              filterType === 'DEBIT' ? chipActive : chipInactive
            }`}
          >
            Débits
          </button>
          <button
            type="button"
            onClick={() => setFilterType('CREDIT')}
            className={`px-3 py-1 rounded-full border text-xs ${
              filterType === 'CREDIT' ? chipActive : chipInactive
            }`}
          >
            Crédits
          </button>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className={darkMode ? 'text-gray-200' : 'text-gray-500'}>
            Statut :
          </span>
          <button
            type="button"
            onClick={() => setFilterStatus('ALL')}
            className={`px-3 py-1 rounded-full border text-xs ${
              filterStatus === 'ALL' ? chipActive : chipInactive
            }`}
          >
            Tous
          </button>
          <button
            type="button"
            onClick={() => setFilterStatus('Terminé')}
            className={`px-3 py-1 rounded-full border text-xs ${
              filterStatus === 'Terminé' ? chipActive : chipInactive
            }`}
          >
            Terminés
          </button>
          <button
            type="button"
            onClick={() => setFilterStatus('En cours')}
            className={`px-3 py-1 rounded-full border text-xs ${
              filterStatus === 'En cours' ? chipActive : chipInactive
            }`}
          >
            En cours
          </button>
        </div>
      </div>

      {/* LISTE DES TRANSACTIONS */}
      <div className="space-y-3">
        {filteredTransactions.map((t) => {
          const isDebit = t.type === 'DEBIT';
          const Icon = isDebit ? ArrowDownRight : ArrowUpRight;
          const amountStr = formatCurrency(Math.abs(t.amount), t.currency);

          return (
            <div
              key={t.id}
              onClick={() => setSelectedTx(t)}
              className={
                'rounded-2xl px-4 py-3 md:px-5 md:py-4 flex items-center justify-between gap-3 transition cursor-pointer ' +
                cardBg +
                ' hover:border-[#f199a6] hover:bg-[#fde8ea]/70'
              }
            >
              <div className="flex items-center gap-3">
                <div
                  className={
                    'w-10 h-10 rounded-xl flex items-center justify-center ' +
                    (isDebit
                      ? 'bg-[#fde8ea] text-[#c8102e]'
                      : 'bg-emerald-50 text-emerald-600')
                  }
                >
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {t.label}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {t.account} • {t.category}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {t.date}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p
                  className={
                    'text-sm md:text-base font-semibold ' +
                    (isDebit ? 'text-[#c8102e]' : 'text-emerald-600')
                  }
                >
                  {showAmounts
                    ? `${isDebit ? '-' : '+'} ${amountStr}`
                    : '••••••'}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {t.status === 'Terminé' ? (
                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                      Terminé
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                      {t.status}
                    </span>
                  )}
                </p>
              </div>
            </div>
          );
        })}

        {filteredTransactions.length === 0 && (
          <div
            className={`rounded-2xl border border-dashed p-6 text-center text-sm text-gray-500 ${cardBg}`}
          >
            Aucune transaction ne correspond à ces filtres.
          </div>
        )}
      </div>

      {/* MODAL DÉTAIL TRANSACTION */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div
            className={
              'relative w-full max-w-lg mx-4 rounded-3xl p-6 md:p-7 ' +
              cardBg
            }
          >
            {/* bouton fermer */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-4 top-4 inline-flex items-center justify-center rounded-full p-1 hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X size={18} className={darkMode ? 'text-gray-200' : 'text-gray-500'} />
            </button>

            <h3 className={`text-lg font-semibold mb-1 ${textMain}`}>
              Détail de la transaction
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Référence&nbsp;:{' '}
              <span className="font-mono">
                {`TX-${String(selectedTx.id).padStart(6, '0')}`}
              </span>
            </p>

            {(() => {
              const isDebit = selectedTx.type === 'DEBIT';
              const amountAbs = Math.abs(selectedTx.amount);
              const amountStr = formatCurrency(amountAbs, selectedTx.currency);

              return (
                <>
                  {/* Montant principal */}
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-1">Montant</p>
                    <p
                      className={
                        'text-3xl font-bold ' +
                        (isDebit ? 'text-[#c8102e]' : 'text-emerald-500')
                      }
                    >
                      {showAmounts
                        ? `${isDebit ? '-' : '+'} ${amountStr}`
                        : '••••••'}
                    </p>
                  </div>

                  {/* Infos principales */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-[11px] uppercase text-gray-400 mb-1">
                        Libellé
                      </p>
                      <p className={textMain}>{selectedTx.label}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase text-gray-400 mb-1">
                        Date / heure
                      </p>
                      <p className={textMain}>{selectedTx.date}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase text-gray-400 mb-1">
                        Compte
                      </p>
                      <p className={textMain}>{selectedTx.account}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase text-gray-400 mb-1">
                        Catégorie
                      </p>
                      <p className={textMain}>{selectedTx.category}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase text-gray-400 mb-1">
                        Type
                      </p>
                      <p className={textMain}>
                        {isDebit ? 'Débit' : 'Crédit'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase text-gray-400 mb-1">
                        Devise
                      </p>
                      <p className={textMain}>{selectedTx.currency}</p>
                    </div>
                  </div>

                  {/* Statut */}
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <div>
                      <p className="text-[11px] uppercase text-gray-400 mb-1">
                        Statut
                      </p>
                      {selectedTx.status === 'Terminé' ? (
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                          Terminé
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                          {selectedTx.status}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Boutons */}
                  <div className="mt-6 flex flex-col md:flex-row gap-2">
                    <button
                      type="button"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#a40d24]"
                    >
                      <Download size={16} />
                      Télécharger le reçu
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-100 bg-white/80 dark:bg-black/20 hover:bg-gray-100 dark:hover:bg-black/40"
                    >
                      Fermer
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
