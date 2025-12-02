// src/pages/Transfers.jsx
import React, { useMemo, useState } from 'react';
import {
  ArrowRightLeft,
  CreditCard,
  User,
  Phone,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

// On réutilise un mock de comptes, cohérent avec Mes comptes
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
  },
];

// Quelques bénéficiaires enregistrés en mock
const savedBeneficiaries = [
  {
    id: 1,
    name: 'KALONJI PATRICK',
    type: 'Interne eFirst',
    accountOrPhone: '001-555777-09',
    bank: 'eFirst Bank',
  },
  {
    id: 2,
    name: 'MOBILE ORANGE MONEY',
    type: 'Mobile Money',
    accountOrPhone: '+243 970 000 000',
    bank: 'Orange Money',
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
    return `${amount?.toFixed(2) ?? amount} ${currency || ''}`;
  }
};

const maskAccountNumber = (num) => {
  if (!num) return '';
  const lastPart = num.slice(-4);
  return `•••• •••• ${lastPart}`;
};

// Calcul simple des frais selon type de virement
const computeFees = (amount, transferType) => {
  const m = Number(amount) || 0;
  if (m <= 0) return 0;

  switch (transferType) {
    case 'INTERNE':
      return 0;
    case 'INTERBANCAIRE':
      return Math.min(Math.max(m * 0.005, 1), 15);
    case 'MOBILE_MONEY':
      return Math.min(Math.max(m * 0.01, 0.5), 10);
    default:
      return 0;
  }
};

const Transfers = ({ darkMode = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const preselectedSourceId = location.state?.sourceAccountId || null;

  const [currentStep, setCurrentStep] = useState(1);

  // Étape 1 : compte source
  const [sourceAccountId, setSourceAccountId] = useState(
    preselectedSourceId || accountsMock[0]?.id || null
  );
  const [showBalance, setShowBalance] = useState(true);

  // Étape 2 : détails virement
  const [transferType, setTransferType] = useState('INTERNE'); // INTERNE | INTERBANCAIRE | MOBILE_MONEY
  const [beneficiaryMode, setBeneficiaryMode] = useState('MANUEL'); // MANUEL | ENREGISTRE
  const [selectedBeneficiaryId, setSelectedBeneficiaryId] = useState(null);

  const [beneficiaryName, setBeneficiaryName] = useState('');
  const [beneficiaryAccount, setBeneficiaryAccount] = useState('');
  const [beneficiaryBank, setBeneficiaryBank] = useState('');

  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  // Étape 3 : OTP
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sourceAccount = useMemo(
    () => accountsMock.find((a) => a.id === sourceAccountId) || null,
    [sourceAccountId]
  );

  const fees = useMemo(
    () => computeFees(amount, transferType),
    [amount, transferType]
  );

  const totalDebit = useMemo(() => {
    const m = Number(amount) || 0;
    return m + fees;
  }, [amount, fees]);

  const handleNextFromStep1 = () => {
    if (!sourceAccount) {
      setError('Veuillez sélectionner un compte à débiter.');
      return;
    }
    setError('');
    setCurrentStep(2);
  };

  const handleBeneficiaryModeChange = (mode) => {
    setBeneficiaryMode(mode);
    setError('');
    if (mode === 'ENREGISTRE') {
      const first = savedBeneficiaries[0];
      if (first) {
        setSelectedBeneficiaryId(first.id);
        setBeneficiaryName(first.name);
        setBeneficiaryAccount(first.accountOrPhone);
        setBeneficiaryBank(first.bank);
      }
    } else {
      setSelectedBeneficiaryId(null);
      setBeneficiaryName('');
      setBeneficiaryAccount('');
      setBeneficiaryBank('');
    }
  };

  const handleSelectBeneficiary = (id) => {
    setSelectedBeneficiaryId(id);
    const b = savedBeneficiaries.find((x) => x.id === id);
    if (b) {
      setBeneficiaryName(b.name);
      setBeneficiaryAccount(b.accountOrPhone);
      setBeneficiaryBank(b.bank);
    }
  };

  const handleNextFromStep2 = () => {
    if (!sourceAccount) {
      setError('Compte source introuvable.');
      return;
    }

    const m = Number(amount);
    if (!amount || isNaN(m) || m <= 0) {
      setError('Veuillez saisir un montant valide.');
      return;
    }

    if (m + fees > sourceAccount.balance) {
      setError("Le solde du compte source est insuffisant pour cette opération.");
      return;
    }

    if (!beneficiaryName || !beneficiaryAccount) {
      setError('Veuillez renseigner les informations du bénéficiaire.');
      return;
    }

    setError('');
    setCurrentStep(3);
  };

  const handleConfirmTransfer = () => {
    if (otp.length !== 6) {
      setError('Veuillez saisir un code OTP à 6 chiffres.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    // Simulation d’un appel API
    setTimeout(() => {
      setIsSubmitting(false);
      const ref = 'TRX-' + Date.now().toString().slice(-8);

      // On envoie toutes les infos nécessaires à la page de succès
      navigate('/transfer-success', {
        state: {
          reference: ref,
          date: new Date().toLocaleString('fr-FR'),
          sourceAccount,
          transferType,
          beneficiaryName,
          beneficiaryAccount,
          beneficiaryBank,
          amount: Number(amount),
          currency: sourceAccount.currency,
          fees,
          totalDebit,
          reason,
        },
      });
    }, 900);
  };

  const sectionsBg = 'bg-white/80 border border-gray-100 shadow-sm rounded-2xl';

  return (
    <div className="space-y-8">
      {/* Titre + stepper simple */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2
            className={
              'text-3xl font-bold ' + (darkMode ? 'text-white' : 'text-gray-900')
            }
          >
            Transfers
          </h2>
          <p className={darkMode ? 'mt-1 text-gray-300' : 'mt-1 text-gray-600'}>
            Effectuez une transaction en trois étapes : compte source, détails et validation.
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 text-xs font-medium">
          {[
            { id: 1, label: 'Compte source' },
            { id: 2, label: 'Détails de la transaction' },
            { id: 3, label: 'Validation' },
          ].map((step) => {
            const active = currentStep === step.id;
            const done = currentStep > step.id;
            return (
              <div key={step.id} className="flex items-center gap-2">
                <div
                  className={
                    'w-7 h-7 rounded-full flex items-center justify-center border text-[11px] ' +
                    (done
                      ? 'bg-emerald-500 text-white border-emerald-500'
                      : active
                        ? 'bg-[#c8102e] text-white border-[#c8102e]'
                        : 'bg-white/70 text-gray-500 border-gray-300')
                  }
                >
                  {done ? <CheckCircle2 size={16} /> : step.id}
                </div>
                <span
                  className={
                    'hidden sm:inline ' +
                    (active ? 'text-[#c8102e]' : done ? 'text-emerald-600' : 'text-gray-400')
                  }
                >
                  {step.label}
                </span>
                {step.id < 3 && (
                  <ChevronRight className="hidden sm:inline text-gray-400" size={16} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Message d’erreur global */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* STEP 1 : COMPTE SOURCE */}
      {currentStep === 1 && (
        <>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-gray-700">
              Sélectionnez le compte à débiter
            </p>
            <button
              type="button"
              onClick={() => setShowBalance((prev) => !prev)}
              className="text-xs font-medium text-gray-600 hover:text-gray-900 underline"
            >
              {showBalance ? 'Masquer les soldes' : 'Afficher les soldes'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {accountsMock.map((acc) => {
              const isSelected = acc.id === Number(sourceAccountId);

              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => {
                    setSourceAccountId(acc.id);
                    setError('');
                  }}
                  className={
                    sectionsBg +
                    ' relative text-left p-4 md:p-5 transition ' +
                    (isSelected
                      ? 'border-[#c8102e] bg-[#fde8ea]/85 ring-2 ring-[#c8102e]/25'
                      : 'hover:border-[#f199a6] hover:bg-[#fde8ea]/50')
                  }
                >
                  {isSelected && (
                    <span className="absolute top-2.5 right-3 flex items-center gap-1 text-[11px] font-semibold text-[#c8102e] -mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Sélectionné
                    </span>
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 w-10 h-10 rounded-xl bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                        <CreditCard size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{acc.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {acc.type} · {maskAccountNumber(acc.number)}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          Statut :{' '}
                          <span
                            className={
                              acc.status === 'Actif'
                                ? 'text-emerald-600'
                                : 'text-amber-600'
                            }
                          >
                            {acc.status}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-gray-500">Solde dispo.</p>
                      <p className="text-base font-semibold text-gray-900">
                        {showBalance
                          ? formatCurrency(acc.balance, acc.currency)
                          : '••••••'}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">{acc.currency}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end mt-4">
            <button
              type="button"
              onClick={handleNextFromStep1}
              className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#a40d24]"
            >
              Continuer
              <ChevronRight size={16} />
            </button>
          </div>
        </>
      )}

      {/* STEP 2 : DÉTAILS DU VIREMENT */}
      {currentStep === 2 && sourceAccount && (
        <>
          {/* Rappel compte source */}
          <div className={sectionsBg + ' p-4 flex justify-between items-center'}>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-9 h-9 rounded-xl bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                <CreditCard size={18} />
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {sourceAccount.name}{' '}
                  {sourceAccount.isPrimary && (
                    <span className="ml-1 text-[10px] rounded-full bg-[#fde8ea] px-2 py-0.5 text-[#c8102e] uppercase">
                      Principal
                    </span>
                  )}
                </p>
                <p className="text-xs text-gray-500">
                  {sourceAccount.type} · {maskAccountNumber(sourceAccount.number)}
                </p>
              </div>
            </div>
            <div className="text-right text-xs">
              <p className="text-gray-500">Solde disponible</p>
              <p className="text-sm font-semibold text-gray-900">
                {showBalance
                  ? formatCurrency(sourceAccount.balance, sourceAccount.currency)
                  : '••••••'}
              </p>
            </div>
          </div>

          {/* Type de virement */}
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-700 mb-2">Type de virement</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setTransferType('INTERNE');
                  setError('');
                }}
                className={`px-3 py-1.5 rounded-full border text-xs ${transferType === 'INTERNE'
                  ? 'bg-[#c8102e] text-white border-[#c8102e]'
                  : 'border-gray-300 text-gray-700 bg-white/80 hover:bg-gray-100'
                  }`}
              >
                Interne eFirst
              </button>
              <button
                type="button"
                onClick={() => {
                  setTransferType('INTERBANCAIRE');
                  setError('');
                }}
                className={`px-3 py-1.5 rounded-full border text-xs ${transferType === 'INTERBANCAIRE'
                  ? 'bg-[#c8102e] text-white border-[#c8102e]'
                  : 'border-gray-300 text-gray-700 bg-white/80 hover:bg-gray-100'
                  }`}
              >
                Interbancaire
              </button>
              <button
                type="button"
                onClick={() => {
                  setTransferType('MOBILE_MONEY');
                  setError('');
                }}
                className={`px-3 py-1.5 rounded-full border text-xs ${transferType === 'MOBILE_MONEY'
                  ? 'bg-[#c8102e] text-white border-[#c8102e]'
                  : 'border-gray-300 text-gray-700 bg-white/80 hover:bg-gray-100'
                  }`}
              >
                Mobile Money
              </button>
            </div>
          </div>

          {/* Bénéficiaire */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            {/* Colonne gauche : infos bénéficiaire + montant */}
            <div className="lg:col-span-2 space-y-4">
              <div className={sectionsBg + ' p-4 md:p-5 space-y-4'}>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-700">
                    Informations du bénéficiaire
                  </p>
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => handleBeneficiaryModeChange('MANUEL')}
                      className={
                        'px-3 py-1 rounded-full border ' +
                        (beneficiaryMode === 'MANUEL'
                          ? 'bg-[#c8102e] text-white border-[#c8102e]'
                          : 'border-gray-300 text-gray-600 bg-white/80')
                      }
                    >
                      Saisie manuelle
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBeneficiaryModeChange('ENREGISTRE')}
                      className={
                        'px-3 py-1 rounded-full border ' +
                        (beneficiaryMode === 'ENREGISTRE'
                          ? 'bg-[#c8102e] text-white border-[#c8102e]'
                          : 'border-gray-300 text-gray-600 bg-white/80')
                      }
                    >
                      Bénéficiaires enregistrés
                    </button>
                  </div>
                </div>

                {beneficiaryMode === 'ENREGISTRE' && (
                  <div className="flex flex-col gap-2 mb-2">
                    {savedBeneficiaries.map((b) => {
                      const selected = b.id === selectedBeneficiaryId;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => handleSelectBeneficiary(b.id)}
                          className={
                            'flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs ' +
                            (selected
                              ? 'border-[#c8102e] bg-[#fde8ea]/80'
                              : 'border-gray-200 bg-white/70 hover:bg-gray-50')
                          }
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-[#fde8ea] text-[#c8102e] flex items-center justify-center">
                              <User size={14} />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-800">{b.name}</p>
                              <p className="text-[11px] text-gray-500">
                                {b.type} · {b.accountOrPhone}
                              </p>
                            </div>
                          </div>
                          <span className="text-[10px] text-gray-400">{b.bank}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Nom du bénéficiaire
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                        <User size={14} />
                      </span>
                      <input
                        type="text"
                        className="w-full rounded-lg border border-gray-300 bg-white/80 px-8 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                        value={beneficiaryName}
                        onChange={(e) => setBeneficiaryName(e.target.value)}
                        placeholder="Nom et prénom"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Numéro de compte / Téléphone
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                        <Phone size={14} />
                      </span>
                      <input
                        type="text"
                        className="w-full rounded-lg border border-gray-300 bg-white/80 px-8 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                        value={beneficiaryAccount}
                        onChange={(e) => setBeneficiaryAccount(e.target.value)}
                        placeholder="Ex : 001-xxxxxx-xx ou +243..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Banque / Opérateur
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                      value={beneficiaryBank}
                      onChange={(e) => setBeneficiaryBank(e.target.value)}
                      placeholder={
                        transferType === 'MOBILE_MONEY'
                          ? 'Ex : Airtel Money, Orange Money...'
                          : 'Ex : eFirst Bank, Rawbank...'
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Motif du virement
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Ex : Paiement facture, transfert épargne..."
                    />
                  </div>
                </div>
              </div>

              {/* Montant */}
              <div className={sectionsBg + ' p-4 md:p-5'}>
                <p className="text-sm font-medium text-gray-700 mb-3">
                  Montant à transférer
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Montant
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                        {sourceAccount.currency}
                      </span>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        className="w-full rounded-lg border border-gray-300 bg-white/80 pl-12 pr-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0,00"
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-gray-500">
                      Solde disponible :{' '}
                      {showBalance
                        ? formatCurrency(sourceAccount.balance, sourceAccount.currency)
                        : '••••••'}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Devise
                    </label>
                    <input
                      type="text"
                      disabled
                      className="w-full rounded-lg border border-gray-200 bg-gray-50/80 px-3 py-2 text-sm text-gray-600"
                      value={sourceAccount.currency}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne droite : résumé, frais, total */}
            <div className="space-y-4">
              <div className={sectionsBg + ' p-4 md:p-5 text-sm'}>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Résumé du virement
                </p>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Type</span>
                    <span className="font-medium text-gray-800">
                      {transferType === 'INTERNE'
                        ? 'Interne eFirst'
                        : transferType === 'INTERBANCAIRE'
                          ? 'Interbancaire'
                          : 'Mobile Money'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Montant</span>
                    <span className="font-semibold text-gray-900">
                      {amount ? formatCurrency(Number(amount), sourceAccount.currency) : '—'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Frais estimés</span>
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(fees, sourceAccount.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200 mt-2">
                    <span className="text-gray-700 font-semibold">Total à débiter</span>
                    <span className="font-bold text-[#c8102e]">
                      {formatCurrency(totalDebit, sourceAccount.currency)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-3 text-[11px] text-amber-800">
                Vérifiez bien les informations du bénéficiaire. Certains virements (interbancaires
                ou Mobile Money) sont irréversibles une fois validés.
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleNextFromStep2}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#a40d24]"
                >
                  Continuer vers la validation
                  <ArrowRightLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentStep(1);
                    setError('');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-gray-100"
                >
                  Retour au choix du compte
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* STEP 3 : VALIDATION + OTP */}
      {currentStep === 3 && sourceAccount && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Récap détaillé */}
            <div className="lg:col-span-2 space-y-4">
              <div className={sectionsBg + ' p-4 md:p-5 text-sm space-y-3'}>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Récapitulatif du virement
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-gray-400 text-[11px] uppercase mb-1">Compte débité</p>
                    <p className="font-semibold text-gray-900">{sourceAccount.name}</p>
                    <p className="text-gray-500">
                      {sourceAccount.type} · {maskAccountNumber(sourceAccount.number)}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400 text-[11px] uppercase mb-1">
                      Bénéficiaire
                    </p>
                    <p className="font-semibold text-gray-900">
                      {beneficiaryName || '—'}
                    </p>
                    <p className="text-gray-500">
                      {beneficiaryAccount || '—'}
                      {beneficiaryBank ? ` · ${beneficiaryBank}` : ''}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400 text-[11px] uppercase mb-1">
                      Type de virement
                    </p>
                    <p className="font-medium text-gray-800">
                      {transferType === 'INTERNE'
                        ? 'Interne eFirst'
                        : transferType === 'INTERBANCAIRE'
                          ? 'Interbancaire'
                          : 'Mobile Money'}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400 text-[11px] uppercase mb-1">
                      Motif
                    </p>
                    <p className="text-gray-700">{reason || '—'}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-gray-400 text-[11px] uppercase mb-1">
                      Montant
                    </p>
                    <p className="font-semibold text-gray-900">
                      {formatCurrency(Number(amount || 0), sourceAccount.currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-[11px] uppercase mb-1">
                      Frais
                    </p>
                    <p className="font-semibold text-gray-900">
                      {formatCurrency(fees, sourceAccount.currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-[11px] uppercase mb-1">
                      Total à débiter
                    </p>
                    <p className="font-bold text-[#c8102e]">
                      {formatCurrency(totalDebit, sourceAccount.currency)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Boutons navigation */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentStep(2);
                    setError('');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-gray-100"
                >
                  Modifier les détails
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentStep(1);
                    setError('');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 bg-white/80 hover:bg-gray-100"
                >
                  Changer de compte
                </button>
              </div>
            </div>

            {/* Bloc OTP + validation */}
            <div className="space-y-4">
              <div className={sectionsBg + ' p-4 md:p-5 text-sm'}>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Validation par OTP
                </p>
                <p className="mt-2 text-xs text-gray-600">
                  Un code de confirmation à 6 chiffres est envoyé par SMS ou e-mail. Saisissez-le pour valider l&apos;opération.
                </p>

                <div className="mt-4">
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Code OTP (6 chiffres)
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    inputMode="numeric"
                    className="w-full tracking-[0.4em] text-center rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-lg font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60"
                    value={otp}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, '');
                      if (v.length <= 6) setOtp(v);
                    }}
                    placeholder="••••••"
                  />
                </div>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleConfirmTransfer}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#c8102e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#a40d24] disabled:opacity-70"
                >
                  {isSubmitting ? 'Validation en cours...' : 'Valider le virement'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Transfers;
