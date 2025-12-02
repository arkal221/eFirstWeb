// src/pages/VirtualCards.jsx
import React, { useState } from "react";
import {
  CreditCard,
  Eye,
  EyeOff,
  Plus,
  ShieldCheck,
  Trash2,
  PauseCircle,
  PlayCircle,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from 'react-router-dom';   

const virtualCardsMock = [
  {
    id: 1,
    alias: "Achat en ligne",
    holder: "ARNOLD KALUNDA",
    last4: "0891",
    currency: "USD",
    status: "ACTIVE",
    limit: 500,
    spent: 120.5,
    createdAt: "2025-10-02",
  },
  {
    id: 2,
    alias: "Abonnements",
    holder: "ARNOLD KALUNDA",
    last4: "7722",
    currency: "USD",
    status: "PAUSED",
    limit: 200,
    spent: 80.0,
    createdAt: "2025-09-15",
  },
];

const VirtualCards = ({ darkMode = false }) => {

  const navigate = useNavigate();
  
  const [showNumbers, setShowNumbers] = useState(false);

  // On passe les cartes en state pour pouvoir les modifier
  const [virtualCards, setVirtualCards] = useState(virtualCardsMock);

  // Modal confirmation (suspendre / réactiver / supprimer)
  const [confirmModal, setConfirmModal] = useState({
    open: false,
    card: null,
    action: null, // "SUSPEND" | "REACTIVATE" | "DELETE"
  });

  // Modal création de nouvelle carte
  const [newCardOpen, setNewCardOpen] = useState(false);
  const [newAlias, setNewAlias] = useState("");
  const [newCurrency, setNewCurrency] = useState("USD");
  const [newLimit, setNewLimit] = useState("");
  const [newCardError, setNewCardError] = useState("");

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textColor = darkMode ? "text-gray-300" : "text-gray-600";

  const totalVirtual = virtualCards.length;
  const activeCount = virtualCards.filter((c) => c.status === "ACTIVE").length;
  const totalLimit = virtualCards.reduce((sum, c) => sum + c.limit, 0);
  const totalSpent = virtualCards.reduce((sum, c) => sum + c.spent, 0);

  // --- HANDLERS MODAL CONFIRMATION ---

  const openConfirmModal = (card, action) => {
    setConfirmModal({
      open: true,
      card,
      action,
    });
  };

  const closeConfirmModal = () => {
    setConfirmModal({
      open: false,
      card: null,
      action: null,
    });
  };

  const handleConfirmAction = () => {
    if (!confirmModal.card || !confirmModal.action) return;

    const { card, action } = confirmModal;

    setVirtualCards((prev) => {
      if (action === "DELETE") {
        return prev.filter((c) => c.id !== card.id);
      }

      return prev.map((c) => {
        if (c.id !== card.id) return c;
        if (action === "SUSPEND") {
          return { ...c, status: "PAUSED" };
        }
        if (action === "REACTIVATE") {
          return { ...c, status: "ACTIVE" };
        }
        return c;
      });
    });

    closeConfirmModal();
  };

  const getConfirmTexts = () => {
    const { card, action } = confirmModal;
    if (!card || !action) return { title: "", message: "", confirmLabel: "" };

    if (action === "SUSPEND") {
      return {
        title: "Suspendre la carte virtuelle",
        message: `Voulez-vous vraiment suspendre la carte “${card.alias}” (•••• ${card.last4}) ? Elle ne pourra plus être utilisée tant que vous ne la réactiverez pas.`,
        confirmLabel: "Oui, suspendre",
      };
    }
    if (action === "REACTIVATE") {
      return {
        title: "Réactiver la carte virtuelle",
        message: `Voulez-vous réactiver la carte “${card.alias}” (•••• ${card.last4}) ? Elle redeviendra utilisable immédiatement.`,
        confirmLabel: "Oui, réactiver",
      };
    }
    // DELETE
    return {
      title: "Supprimer la carte virtuelle",
      message: `Cette action est définitive. Voulez-vous supprimer la carte “${card.alias}” (•••• ${card.last4}) ?`,
      confirmLabel: "Oui, supprimer",
    };
  };

  // --- HANDLERS MODAL CREATION ---

  const openNewCardModal = () => {
    setNewAlias("");
    setNewCurrency("USD");
    setNewLimit("");
    setNewCardError("");
    setNewCardOpen(true);
  };

  const closeNewCardModal = () => {
    setNewCardOpen(false);
  };

  const handleCreateNewCard = () => {
    if (!newAlias.trim()) {
      setNewCardError("Veuillez saisir un libellé pour la carte.");
      return;
    }
    const limitValue = Number(newLimit);
    if (isNaN(limitValue) || limitValue <= 0) {
      setNewCardError("Veuillez saisir un plafond valide (supérieur à 0).");
      return;
    }

    const newId =
      virtualCards.length > 0
        ? Math.max(...virtualCards.map((c) => c.id)) + 1
        : 1;

    const randomLast4 = String(
      Math.floor(1000 + Math.random() * 9000)
    );

    const today = new Date().toISOString().slice(0, 10);

    const newCard = {
      id: newId,
      alias: newAlias.trim(),
      holder: "ARNOLD KALUNDA",
      last4: randomLast4,
      currency: newCurrency,
      status: "ACTIVE",
      limit: limitValue,
      spent: 0,
      createdAt: today,
    };

    setVirtualCards((prev) => [newCard, ...prev]);
    closeNewCardModal();
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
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
            <h2 className={`text-3xl font-bold ${titleColor}`}>
              Gestion des cartes virtuelles
            </h2>
            <p className={`mt-1 text-sm ${textColor}`}>
              Créez, suspendez et contrôlez vos cartes virtuelles pour les
              paiements en ligne.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowNumbers((prev) => !prev)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white/70 text-sm text-gray-700 hover:bg-white dark:bg-black/20 dark:text-gray-200 dark:border-white/10"
          >
            {showNumbers ? <EyeOff size={16} /> : <Eye size={16} />}
            {showNumbers ? "Masquer numéros" : "Afficher numéros"}
          </button>

          <button
            type="button"
            onClick={openNewCardModal}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c8102e] text-white text-sm hover:bg-[#a40d24]"
          >
            <Plus size={16} />
            Nouvelle carte virtuelle
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white/70 dark:bg-black/30 border border-gray-200 dark:border-white/10 p-4 shadow-sm">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Nombre de cartes
          </p>
          <p className={`mt-2 text-2xl font-bold ${titleColor}`}>{totalVirtual}</p>
        </div>
        <div className="rounded-2xl bg-white/70 dark:bg-black/30 border border-gray-200 dark:border-white/10 p-4 shadow-sm">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Cartes actives
          </p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">{activeCount}</p>
        </div>
        <div className="rounded-2xl bg-white/70 dark:bg-black/30 border border-gray-200 dark:border-white/10 p-4 shadow-sm">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Plafond cumulé
          </p>
          <p className={`mt-2 text-xl font-semibold ${titleColor}`}>
            {totalLimit.toFixed(2)} USD
          </p>
        </div>
        <div className="rounded-2xl bg-white/70 dark:bg-black/30 border border-gray-200 dark:border-white/10 p-4 shadow-sm">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Déjà dépensé
          </p>
          <p className="mt-2 text-xl font-semibold text-[#c8102e]">
            {totalSpent.toFixed(2)} USD
          </p>
        </div>
      </div>

      {/* LISTE DES CARTES VIRTUELLES */}
      <div
        className={`rounded-2xl p-5 ${darkMode
            ? "bg-black/30 border border-white/10"
            : "bg-white/80 border border-gray-200"
          }`}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-lg font-semibold ${titleColor}`}>
            Mes cartes virtuelles
          </h3>
        </div>

        <div className="space-y-3">
          {virtualCards.map((card) => {
            const statusChip =
              card.status === "ACTIVE" ? (
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                  Active
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                  Suspendue
                </span>
              );

            const usage = `${card.spent.toFixed(2)} / ${card.limit.toFixed(
              2
            )} ${card.currency}`;

            return (
              <div
                key={card.id}
                className="rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-black/20 px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#c8102e]/15 text-[#c8102e] flex items-center justify-center">
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      {card.alias}
                      {statusChip}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {card.holder} • Carte virtuelle ••••{" "}
                      {showNumbers ? card.last4 : "••••"}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Plafond / Utilisation : {usage}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {card.status === "ACTIVE" ? (
                    <button
                      type="button"
                      onClick={() => openConfirmModal(card, "SUSPEND")}
                      className="flex items-center gap-1 text-xs bg-amber-50 text-amber-700 px-2.5 py-1 rounded-lg border border-amber-200 hover:bg-amber-100"
                    >
                      <PauseCircle size={14} /> Suspendre
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openConfirmModal(card, "REACTIVATE")}
                      className="flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg border border-emerald-200 hover:bg-emerald-100"
                    >
                      <PlayCircle size={14} /> Réactiver
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => openConfirmModal(card, "DELETE")}
                    className="flex items-center gap-1 text-xs bg-red-50 text-red-600 px-2.5 py-1 rounded-lg border border-red-200 hover:bg-red-100"
                  >
                    <Trash2 size={14} /> Supprimer
                  </button>
                </div>
              </div>
            );
          })}

          {virtualCards.length === 0 && (
            <div className="text-sm text-gray-500">
              Aucune carte virtuelle pour le moment.
            </div>
          )}
        </div>
      </div>

      {/* INFO SÉCURITÉ */}
      <div
        className={`rounded-xl p-4 flex items-start gap-3 ${darkMode
            ? "bg-black/30 border border-white/10"
            : "bg-white/70 border border-gray-200"
          }`}
      >
        <ShieldCheck size={20} className="text-emerald-500 mt-0.5" />
        <p className={`text-sm ${textColor}`}>
          Les cartes virtuelles vous permettent de limiter les risques lors de
          vos paiements en ligne : vous pouvez fixer un plafond, suspendre
          temporairement une carte ou la supprimer après usage.
        </p>
      </div>

      {/* MODAL CONFIRMATION ACTION */}
      {confirmModal.open && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div
            className={`w-full max-w-md rounded-2xl p-5 ${darkMode
                ? "bg-gray-900 border border-white/10"
                : "bg-white border border-gray-200"
              } shadow-2xl`}
          >
            {(() => {
              const { title, message, confirmLabel } = getConfirmTexts();
              const isDelete = confirmModal.action === "DELETE";

              return (
                <>
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={
                        "w-9 h-9 rounded-full flex items-center justify-center " +
                        (isDelete
                          ? "bg-red-50 text-red-600"
                          : "bg-amber-50 text-amber-600")
                      }
                    >
                      <AlertTriangle size={18} />
                    </div>
                    <h4
                      className={`text-sm font-semibold ${darkMode ? "text-white" : "text-gray-900"
                        }`}
                    >
                      {title}
                    </h4>
                  </div>

                  <p className={`text-sm ${textColor}`}>{message}</p>

                  <div className="mt-5 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={closeConfirmModal}
                      className="px-4 py-2 text-sm rounded-lg border border-gray-300 bg-white/80 text-gray-700 hover:bg-gray-100 dark:bg-black/40 dark:text-gray-200 dark:border-white/15"
                    >
                      Annuler
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmAction}
                      className={
                        "px-4 py-2 text-sm rounded-lg text-white " +
                        (isDelete
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-[#c8102e] hover:bg-[#a40d24]")
                      }
                    >
                      {confirmLabel}
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* MODAL NOUVELLE CARTE VIRTUELLE */}
      {newCardOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div
            className={`w-full max-w-md rounded-2xl p-5 ${darkMode
                ? "bg-gray-900 border border-white/10"
                : "bg-white border border-gray-200"
              } shadow-2xl`}
          >
            <h4
              className={`text-sm font-semibold mb-1 ${darkMode ? "text-white" : "text-gray-900"
                }`}
            >
              Nouvelle carte virtuelle
            </h4>
            <p className={`text-xs mb-4 ${textColor}`}>
              Définissez un libellé, une devise et un plafond pour cette carte
              virtuelle.
            </p>

            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                  Libellé de la carte
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:text-gray-100 dark:border-white/15"
                  value={newAlias}
                  onChange={(e) => {
                    setNewAlias(e.target.value);
                    setNewCardError("");
                  }}
                  placeholder="Ex : Achats en ligne, Abonnements..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                    Devise
                  </label>
                  <select
                    className="w-full rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:text-gray-100 dark:border-white/15"
                    value={newCurrency}
                    onChange={(e) => setNewCurrency(e.target.value)}
                  >
                    <option value="USD">USD</option>
                    <option value="CDF">CDF</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                    Plafond
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="w-full rounded-lg border border-gray-300 bg-white/80 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/60 dark:bg-black/30 dark:text-gray-100 dark:border-white/15"
                    value={newLimit}
                    onChange={(e) => {
                      setNewLimit(e.target.value);
                      setNewCardError("");
                    }}
                    placeholder="Ex : 200.00"
                  />
                </div>
              </div>

              {newCardError && (
                <p className="text-xs text-red-600 mt-1">{newCardError}</p>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={closeNewCardModal}
                className="px-4 py-2 text-sm rounded-lg border border-gray-300 bg-white/80 text-gray-700 hover:bg-gray-100 dark:bg-black/40 dark:text-gray-200 dark:border-white/15"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleCreateNewCard}
                className="px-4 py-2 text-sm rounded-lg text-white bg-[#c8102e] hover:bg-[#a40d24]"
              >
                Créer la carte
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VirtualCards;
