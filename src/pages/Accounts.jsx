// src/pages/AccountsPage.jsx
import React, { useState, useMemo } from 'react';
import { CreditCard, ArrowRightLeft, Eye, MoreHorizontal, Filter } from 'lucide-react';
import { EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';   

const accountsMock = [
  {
    id: 1,
    name: 'Compte courant principal',
    type: 'Compte courant',
    number: '001-245678-01',
    currency: 'CDF',
    balance: 1450000.75,
    status: 'Actif',
    isPrimary: true,
    lastUpdate: '2025-11-20 14:32',
  },
  {
    id: 2,
    name: 'Compte épargne projet',
    type: 'Épargne',
    number: '001-987654-02',
    currency: 'USD',
    balance: 2300.5,
    status: 'Actif',
    isPrimary: false,
    lastUpdate: '2025-11-19 10:05',
  },
  {
    id: 3,
    name: 'Compte salaire',
    type: 'Compte courant',
    number: '001-332211-03',
    currency: 'CDF',
    balance: 245000.0,
    status: 'Actif',
    isPrimary: false,
    lastUpdate: '2025-11-18 08:47',
  },
  {
    id: 4,
    name: 'Compte bloqué',
    type: 'Dépôt à terme',
    number: '001-443322-04',
    currency: 'USD',
    balance: 5000.0,
    status: 'Bloqué',
    isPrimary: false,
    lastUpdate: '2025-11-10 09:12',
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
    return `${amount.toFixed(2)} ${currency || ''}`;
  }
};

const maskAccountNumber = (num) => {
  if (!num) return '';
  const lastPart = num.slice(-4);
  return `•••• •••• ${lastPart}`;
};

const Accounts = ({ darkMode = false }) => {

  const navigate = useNavigate();

  const [selectedAccountId, setSelectedAccountId] = useState(accountsMock[0]?.id || null);
  const [filterType, setFilterType] = useState('ALL');
  const [filterCurrency, setFilterCurrency] = useState('ALL');

  const [showBalance, setShowBalance] = useState(true);
  const toggleBalance = () => setShowBalance((prev) => !prev);

  const filteredAccounts = useMemo(() => {
    return accountsMock.filter((acc) => {
      if (filterType !== 'ALL' && acc.type !== filterType) return false;
      if (filterCurrency !== 'ALL' && acc.currency !== filterCurrency) return false;
      return true;
    });
  }, [filterType, filterCurrency]);

  const selectedAccount = useMemo(
    () => accountsMock.find((acc) => acc.id === selectedAccountId),
    [selectedAccountId]
  );

  const totalBalanceByCurrency = useMemo(() => {
    return accountsMock.reduce((agg, acc) => {
      agg[acc.currency] = (agg[acc.currency] || 0) + acc.balance;
      return agg;
    }, {});
  }, []);

  const liquiditesCDF = totalBalanceByCurrency['CDF'] || 0;
  const economiesUSD = totalBalanceByCurrency['USD'] || 0;
  const dettes = 0; // placeholder

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2
            className={
              'text-3xl font-bold ' +
              (darkMode ? 'text-white' : 'text-gray-900')
            }
          >
            Mes comptes
          </h2>
          <p
            className={
              'mt-1 ' +
              (darkMode ? 'text-gray-300' : 'text-gray-600')
            }
          >
            Vue d’ensemble de vos comptes bancaires et soldes disponibles.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Masquer / Afficher solde */}
          <button
            onClick={toggleBalance}
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-white"
          >
            {showBalance ? <Eye size={16} /> : <EyeOff size={16} />}
            {showBalance ? 'Masquer solde' : 'Afficher solde'}
          </button>

          {/* Filtres */}
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-white">
            <Filter size={16} />
            Filtres rapides
          </button>

          {/* Faire un virement */}
          <button
            onClick={() => navigate('/transactions/transfers')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#a40d24]"
          >
            <ArrowRightLeft size={16} />
            Faire une transaction
          </button>

        </div>
      </div>

      {/* Filtres Type / Devise */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm">
          <span className={darkMode ? 'text-gray-200' : 'text-gray-500'}>
            Type :
          </span>
          <button
            onClick={() => setFilterType('ALL')}
            className={`px-3 py-1 rounded-full border text-xs ${filterType === 'ALL'
              ? 'bg-[#c8102e] text-white border-[#c8102e]'
              : 'border-gray-300 text-gray-200 md:text-gray-600 hover:bg-gray-100 bg-white/70'
              }`}
          >
            Tous
          </button>
          <button
            onClick={() => setFilterType('Compte courant')}
            className={`px-3 py-1 rounded-full border text-xs ${filterType === 'Compte courant'
              ? 'bg-[#c8102e] text-white border-[#c8102e]'
              : 'border-gray-300 text-gray-200 md:text-gray-600 hover:bg-gray-100 bg-white/70'
              }`}
          >
            Compte courant
          </button>
          <button
            onClick={() => setFilterType('Épargne')}
            className={`px-3 py-1 rounded-full border text-xs ${filterType === 'Épargne'
              ? 'bg-[#c8102e] text-white border-[#c8102e]'
              : 'border-gray-300 text-gray-200 md:text-gray-600 hover:bg-gray-100 bg-white/70'
              }`}
          >
            Épargne
          </button>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className={darkMode ? 'text-gray-200' : 'text-gray-500'}>
            Devise :
          </span>
          <button
            onClick={() => setFilterCurrency('ALL')}
            className={`px-3 py-1 rounded-full border text-xs ${filterCurrency === 'ALL'
              ? 'bg-[#c8102e] text-white border-[#c8102e]'
              : 'border-gray-300 text-gray-200 md:text-gray-600 hover:bg-gray-100 bg-white/70'
              }`}
          >
            Toutes
          </button>
          <button
            onClick={() => setFilterCurrency('CDF')}
            className={`px-3 py-1 rounded-full border text-xs ${filterCurrency === 'CDF'
              ? 'bg-[#c8102e] text-white border-[#c8102e]'
              : 'border-gray-300 text-gray-200 md:text-gray-600 hover:bg-gray-100 bg-white/70'
              }`}
          >
            CDF
          </button>
          <button
            onClick={() => setFilterCurrency('USD')}
            className={`px-3 py-1 rounded-full border text-xs ${filterCurrency === 'USD'
              ? 'bg-[#c8102e] text-white border-[#c8102e]'
              : 'border-gray-300 text-gray-200 md:text-gray-600 hover:bg-gray-100 bg-white/70'
              }`}
          >
            USD
          </button>
        </div>
      </div>

      {/* Contenu principal : liste + détails */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Liste des comptes */}
        <div className="lg:col-span-2 space-y-4">
          {filteredAccounts.map((account) => {
            const isSelected = account.id === selectedAccountId;
            return (
              <button
                key={account.id}
                type="button"
                onClick={() => setSelectedAccountId(account.id)}
                className={`w-full text-left rounded-2xl border p-4 md:p-5 transition shadow-sm ${isSelected
                  ? 'border-[#c8102e] bg-[#fde8ea]/85'
                  : 'border-gray-100 bg-white/80 hover:border-[#f199a6] hover:bg-[#fde8ea]/70'
                  }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-1 w-10 h-10 rounded-xl flex items-center justify-center ${account.type === 'Épargne'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#fde8ea] text-[#c8102e]'
                        }`}
                    >
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm md:text-base font-semibold text-gray-900">
                          {account.name}
                        </p>
                        {account.isPrimary && (
                          <span className="text-[10px] uppercase tracking-wide rounded-full bg-[#fde8ea] text-[#c8102e] px-2 py-0.5">
                            Principal
                          </span>
                        )}
                        <span
                          className={`text-[10px] uppercase tracking-wide rounded-full px-2 py-0.5 ${account.status === 'Actif'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-700'
                            }`}
                        >
                          {account.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {account.type} · {maskAccountNumber(account.number)}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Dernière mise à jour : {account.lastUpdate}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Solde disponible</p>
                    <p className="text-lg md:text-xl font-bold text-gray-900">
                      {showBalance
                        ? formatCurrency(account.balance, account.currency)
                        : '••••••'}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Devise : {account.currency}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}

          {filteredAccounts.length === 0 && (
            <div className="rounded-2xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
              Aucun compte ne correspond à ces filtres.
            </div>
          )}
        </div>

        {/* Détails du compte sélectionné */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl bg-white/80 border border-gray-100 p-5 shadow-sm sticky top-20">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Détails du compte
            </p>

            {selectedAccount ? (
              <>
                <p className="mt-3 text-lg font-semibold text-gray-900">
                  {selectedAccount.name}
                </p>
                <p className="text-sm text-gray-500 mt-1">{selectedAccount.type}</p>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Numéro de compte</span>
                    <span className="font-medium text-gray-800">
                      {selectedAccount.number}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Solde disponible</span>
                    <span className="font-semibold text-gray-900">
                      {showBalance
                        ? formatCurrency(
                          selectedAccount.balance,
                          selectedAccount.currency
                        )
                        : '••••••'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Devise</span>
                    <span className="font-medium text-gray-800">
                      {selectedAccount.currency}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Statut</span>
                    <span
                      className={`font-medium ${selectedAccount.status === 'Actif'
                        ? 'text-emerald-600'
                        : 'text-amber-600'
                        }`}
                    >
                      {selectedAccount.status}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('/transactions/transfers', { state: { sourceAccountId: selectedAccount.id } })}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#a40d24]"
                  >
                    <ArrowRightLeft size={16} />
                    Faire une transaction depuis ce compte
                  </button>

                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    <Eye size={16} />
                    Voir l’historique des transactions
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-xs font-medium text-gray-500 hover:bg-gray-50"
                  >
                    <MoreHorizontal size={14} />
                    Plus d’options
                  </button>
                </div>
              </>
            ) : (
              <p className="mt-4 text-sm text-gray-500">
                Sélectionnez un compte dans la liste pour voir les détails.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Cartes Liquidités / Économies / Dettes en bas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white/80 shadow-sm border border-gray-100 p-4">
          <p className="text-xs text-gray-500">Liquidités</p>
          <p className="mt-2 text-xl font-bold text-gray-900">
            {showBalance ? formatCurrency(liquiditesCDF, 'CDF') : '••••••'}
          </p>
          <p className="mt-1 text-[11px] text-gray-400">Solde consolidé courant</p>
        </div>

        <div className="rounded-2xl bg-white/80 shadow-sm border border-gray-100 p-4">
          <p className="text-xs text-gray-500">Économies</p>
          <p className="mt-2 text-xl font-bold text-gray-900">
            {showBalance ? formatCurrency(economiesUSD, 'USD') : '••••••'}
          </p>
          <p className="mt-1 text-[11px] text-gray-400">Solde consolidé épargne</p>
        </div>

        <div className="rounded-2xl bg-white/80 shadow-sm border border-gray-100 p-4">
          <p className="text-xs text-gray-500">Dettes</p>
          <p className="mt-2 text-xl font-bold text-gray-900">
            {showBalance ? formatCurrency(dettes, 'CDF') : '••••••'}
          </p>
          <p className="mt-1 text-[11px] text-gray-400">Total estimatif dû</p>
        </div>
      </div>
    </div>
  );
};

export default Accounts;
