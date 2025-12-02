// src/pages/Messages.jsx
import React, { useState, useMemo } from "react";
import {
  MessageCircle,
  Search,
  Send,
  Shield,
  AlertCircle,
  CheckCircle2,
  Clock,
} from "lucide-react";

const mockThreads = [
  {
    id: 1,
    title: "Suivi de ma demande de prêt auto",
    lastMessagePreview: "Nous analysons actuellement votre dossier...",
    lastActivity: "Aujourd'hui · 10:15",
    unread: 2,
    tag: "Prêt",
  },
  {
    id: 2,
    title: "Problème d'accès à l'application",
    lastMessagePreview: "Pouvez-vous essayer de vous reconnecter...",
    lastActivity: "Hier · 18:42",
    unread: 0,
    tag: "Support technique",
  },
  {
    id: 3,
    title: "Mise à jour de mes informations KYC",
    lastMessagePreview: "Merci, vos documents ont bien été reçus.",
    lastActivity: "25 nov · 09:20",
    unread: 0,
    tag: "KYC",
  },
];

const mockMessagesByThread = {
  1: [
    {
      id: 1,
      from: "user",
      content:
        "Bonjour, je souhaite avoir un suivi sur ma demande de prêt auto.",
      time: "10:02",
    },
    {
      id: 2,
      from: "bank",
      content:
        "Bonjour, votre demande est bien reçue. Nous analysons actuellement votre dossier.",
      time: "10:10",
    },
    {
      id: 3,
      from: "bank",
      content:
        "Un conseiller pourrait vous contacter pour des informations complémentaires.",
      time: "10:15",
    },
  ],
  2: [
    {
      id: 1,
      from: "user",
      content:
        "Je n'arrive plus à accéder à l'application, un message d'erreur s'affiche.",
      time: "18:21",
    },
    {
      id: 2,
      from: "bank",
      content:
        "Pouvez-vous essayer de vous déconnecter puis vous reconnecter ?",
      time: "18:42",
    },
  ],
  3: [
    {
      id: 1,
      from: "user",
      content:
        "J'ai déposé mes nouveaux justificatifs d'identité, sont-ils bien pris en compte ?",
      time: "09:12",
    },
    {
      id: 2,
      from: "bank",
      content:
        "Merci, vos documents ont bien été reçus. Ils seront validés sous 24h.",
      time: "09:20",
    },
  ],
};

const Messages = ({ darkMode = false }) => {
  const [selectedThreadId, setSelectedThreadId] = useState(
    mockThreads[0]?.id ?? null
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [messageInput, setMessageInput] = useState("");

  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const textMuted = darkMode ? "text-gray-300" : "text-gray-600";

  const filteredThreads = useMemo(() => {
    if (!searchTerm) return mockThreads;
    const term = searchTerm.toLowerCase();
    return mockThreads.filter(
      (t) =>
        t.title.toLowerCase().includes(term) ||
        t.lastMessagePreview.toLowerCase().includes(term) ||
        t.tag.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  const selectedThread = useMemo(
    () => filteredThreads.find((t) => t.id === selectedThreadId) || null,
    [filteredThreads, selectedThreadId]
  );

  const messages = useMemo(
    () => (selectedThread ? mockMessagesByThread[selectedThread.id] || [] : []),
    [selectedThread]
  );

  const handleSendMessage = (e) => {
    e?.preventDefault?.();
    if (!messageInput.trim()) return;
    // Ici tu pourras brancher un vrai backend plus tard
    setMessageInput("");
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* HEADER */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className={`text-3xl font-bold ${titleColor}`}>Messages</h2>
          <p className={`mt-1 text-sm ${textMuted}`}>
            Discutez en toute sécurité avec votre conseiller eFirst, suivez vos
            demandes et conservez un historique écrit de vos échanges.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-[11px] text-emerald-700 border border-emerald-100">
          <Shield size={14} />
          <span>Messagerie sécurisée chiffrée</span>
        </div>
      </div>

      {/* INFO BANNIÈRE */}
      <div className="rounded-2xl bg-blue-50/90 border border-blue-200 px-4 py-3 text-xs text-blue-900 flex items-start gap-2">
        <AlertCircle size={14} className="mt-0.5" />
        <p>
          Ne communiquez jamais votre mot de passe, code PIN ou OTP par
          message. La banque ne vous les demandera jamais via cette messagerie.
        </p>
      </div>

      {/* LAYOUT 2 COLONNES */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] gap-4 min-h-[380px]">
        {/* LISTE DES CONVERSATIONS */}
        <div className="rounded-2xl border border-gray-100 bg-white/80 dark:bg-black/40 dark:border-white/10 flex flex-col">
          {/* Search + nouveau message */}
          <div className="p-3 border-b border-gray-100 dark:border-white/10 flex items-center gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                className="w-full rounded-lg border border-gray-200 bg-white/90 pl-8 pr-3 py-1.5 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/50"
                placeholder="Rechercher une conversation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              type="button"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#c8102e] text-white px-3 py-1.5 text-[11px] font-semibold hover:bg-[#a40d24]"
            >
              Nouveau
            </button>
          </div>

          {/* Liste */}
          <div className="flex-1 overflow-y-auto">
            {filteredThreads.length === 0 && (
              <div className="p-4 text-xs text-gray-500">
                Aucune conversation trouvée.
              </div>
            )}

            {filteredThreads.map((t) => {
              const isActive = t.id === selectedThreadId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedThreadId(t.id)}
                  className={
                    "w-full text-left px-4 py-3 border-b border-gray-100 dark:border-white/5 transition " +
                    (isActive
                      ? "bg-[#fde8ea]/90 border-l-4 border-l-[#c8102e]"
                      : "hover:bg-gray-50/80 dark:hover:bg-white/5")
                  }
                >
                  <div className="flex items-start gap-2">
                    <div className="mt-1 w-8 h-8 rounded-full bg-[#c8102e]/10 text-[#c8102e] flex items-center justify-center">
                      <MessageCircle size={16} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">
                          {t.title}
                        </p>
                        {t.unread > 0 && (
                          <span className="ml-2 inline-flex items-center justify-center rounded-full bg-[#c8102e] text-white text-[10px] font-semibold px-1.5 min-w-[18px]">
                            {t.unread}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                        {t.lastMessagePreview}
                      </p>
                      <div className="mt-1 flex items-center justify-between text-[10px]">
                        <span className="inline-flex items-center rounded-full bg-gray-100 text-gray-600 px-1.5 py-0.5 dark:bg-white/10 dark:text-gray-300">
                          {t.tag}
                        </span>
                        <span className="text-gray-400">{t.lastActivity}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* FIL DE MESSAGES */}
        <div className="rounded-2xl border border-gray-100 bg-white/80 dark:bg-black/40 dark:border-white/10 flex flex-col">
          {/* Header fil */}
          <div className="px-4 py-3 border-b border-gray-100 dark:border-white/10 flex items-center justify-between gap-2">
            <div>
              <p className={`text-sm font-semibold ${titleColor}`}>
                {selectedThread
                  ? selectedThread.title
                  : "Sélectionnez une conversation"}
              </p>
              {selectedThread && (
                <p className="text-[11px] text-gray-500 flex items-center gap-1">
                  <Clock size={11} /> Dernier message :{" "}
                  {selectedThread.lastActivity}
                </p>
              )}
            </div>
            <div className="hidden sm:flex items-center gap-1 text-[11px] text-gray-500">
              <Shield size={12} />
              <span>Banque eFirst</span>
            </div>
          </div>

          {/* Zone messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 text-sm">
            {!selectedThread && (
              <p className="text-xs text-gray-500">
                Choisissez une conversation à gauche pour afficher les
                messages.
              </p>
            )}

            {selectedThread &&
              messages.map((m) => {
                const isUser = m.from === "user";
                return (
                  <div
                    key={m.id}
                    className={
                      "flex " + (isUser ? "justify-end" : "justify-start")
                    }
                  >
                    <div
                      className={
                        "max-w-[80%] rounded-2xl px-3 py-2 text-xs shadow-sm " +
                        (isUser
                          ? "bg-[#c8102e] text-white rounded-br-sm"
                          : "bg-gray-100/90 text-gray-800 rounded-bl-sm dark:bg-white/10 dark:text-gray-100")
                      }
                    >
                      <p className="whitespace-pre-wrap">{m.content}</p>
                      <div
                        className={
                          "mt-1 flex items-center gap-1 text-[10px] " +
                          (isUser ? "text-white/80" : "text-gray-500")
                        }
                      >
                        <span>{m.time}</span>
                        {isUser && <CheckCircle2 size={11} />}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Zone saisie */}
          {selectedThread && (
            <form
              onSubmit={handleSendMessage}
              className="border-t border-gray-100 dark:border-white/10 px-4 py-3"
            >
              <div className="flex items-end gap-2">
                <textarea
                  rows={1}
                  className="flex-1 resize-none rounded-lg border border-gray-200 bg-white/90 px-3 py-2 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c8102e]/50"
                  placeholder="Écrire un message à votre conseiller..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={!messageInput.trim()}
                  className="inline-flex items-center justify-center rounded-full bg-[#c8102e] text-white px-3 py-2 text-xs font-semibold hover:bg-[#a40d24] disabled:opacity-50"
                >
                  <Send size={14} />
                </button>
              </div>
              <p className="mt-1 text-[10px] text-gray-400 flex items-center gap-1">
                <Shield size={11} />
                Les réponses sont traitées par un conseiller eFirst, généralement
                dans un délai de quelques heures ouvrées.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
