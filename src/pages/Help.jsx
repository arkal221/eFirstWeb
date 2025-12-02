import { useState } from "react";

export default function Help() {
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      id: 1,
      q: "Comment puis-je ouvrir un nouveau compte ?",
      a: "Cliquez sur 'Compte' dans le menu principal, puis sur 'Ouvrir un compte' et suivez les étapes. Vous aurez besoin d'une pièce d'identité et d'un justificatif de domicile.",
    },
    {
      id: 2,
      q: "Comment changer mon mot de passe ?",
      a: "Allez dans 'Profil' → 'Sécurité' → 'Modifier le mot de passe'. Utilisez un mot de passe fort et activez l'authentification à deux facteurs pour plus de sécurité.",
    },
    {
      id: 3,
      q: "Que faire en cas de transaction inconnue ?",
      a: "Bloquez immédiatement la carte depuis l'onglet 'Cartes', puis contactez le support via le chat ou le numéro d'assistance. Nous lancerons une enquête et vous rembourserons si nécessaire.",
    },
    {
      id: 4,
      q: "Quels sont les frais pour les virements internationaux ?",
      a: "Les frais varient selon la devise et la destination. Consultez la page 'Tarifs' dans 'Aide' ou contactez le support pour un calcul précis.",
    },
  ];

  const resources = [
    { title: "Documentation API", desc: "Accédez à nos endpoints pour intégration tierce.", href: "#" },
    { title: "Sécurité & confidentialité", desc: "En savoir plus sur notre politique de sécurité et chiffrement.", href: "#" },
    { title: "Guides utilisateur", desc: "Tutoriels pas à pas (app mobile et web).", href: "#" },
  ];

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Centre d'aide</h1>
        <p className="text-gray-600">Besoin d'aide ? Retrouvez les guides, FAQ, et options de contact pour votre gestion bancaire.</p>
      </header>

      <section className="bg-white shadow rounded-lg p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700">Rechercher dans l'aide</label>
            <div className="mt-2 flex">
              <input
                id="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full border border-gray-200 rounded-l px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Ex. mot de passe, virement, sécurité..."
              />
              <button
                onClick={() => setQuery("")}
                className="px-4 bg-indigo-600 text-white rounded-r hover:bg-indigo-700"
                aria-label="Réinitialiser la recherche"
              >
                Effacer
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2">Astuce : essayez des mots-clés comme « virement », « carte bloquée » ou « frais ».</p>
          </div>

          <div className="w-64 border-l pl-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Assistance rapide</h3>
            <div className="text-sm text-gray-600">
              <div className="mb-2">
                <span className="font-medium">Chat en direct</span>
                <div className="text-xs text-gray-500">Disponible 24/7</div>
                <button className="mt-2 w-full bg-green-500 text-white py-1 rounded hover:bg-green-600">Ouvrir le chat</button>
              </div>

              <div>
                <span className="font-medium">Téléphone</span>
                <div className="text-xs text-gray-500">Lundi–Vendredi, 8:00–20:00</div>
                <a href="tel:+33123456789" className="mt-2 inline-block w-full text-center border border-gray-200 rounded py-1 hover:bg-gray-50">+33 1 23 45 67 89</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="grid md:grid-cols-2 gap-6">
        {/* FAQ */}
        <article className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Questions fréquentes</h2>
          <p className="text-sm text-gray-500 mb-4">
            Retrouvez les réponses rapides aux demandes les plus courantes. Cliquez pour développer une réponse.
          </p>

          <div className="space-y-3">
            {(filteredFaqs.length ? filteredFaqs : faqs).map((f) => (
              <div key={f.id} className="border border-gray-100 rounded">
                <button
                  onClick={() => setOpenFaq(openFaq === f.id ? null : f.id)}
                  className="w-full text-left px-4 py-3 flex justify-between items-start"
                >
                  <div>
                    <div className="font-medium text-gray-800">{f.q}</div>
                    <div className="text-xs text-gray-500 mt-1">ID #{f.id}</div>
                  </div>
                  <div className="ml-4 text-indigo-600 font-bold">{openFaq === f.id ? "−" : "+"}</div>
                </button>
                {openFaq === f.id && (
                  <div className="px-4 pb-4 text-sm text-gray-600 border-t border-gray-100">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 text-sm text-gray-500">
            Vous ne trouvez pas la réponse ? <button onClick={() => (window.location = "#contact")} className="text-indigo-600 underline">Contactez le support</button>.
          </div>
        </article>

        {/* Ressources et guides */}
        <aside id="contact" className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Ressources & guides</h2>

          <div className="grid gap-4">
            {resources.map((r, idx) => (
              <a
                key={idx}
                href={r.href}
                className="block border border-gray-100 rounded p-4 hover:shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-gray-800">{r.title}</div>
                    <div className="text-sm text-gray-500 mt-1">{r.desc}</div>
                  </div>
                  <div className="text-indigo-600 font-semibold">→</div>
                </div>
              </a>
            ))}
          </div>

          <div className="border-t mt-6 pt-4 text-sm text-gray-600">
            <div className="mb-3">
              <div className="font-semibold">Support client</div>
              <div className="text-xs text-gray-500">Disponible par email, téléphone ou chat.</div>
              <div className="mt-2 flex gap-2">
                <a href="mailto:support@banque-exemple.fr" className="px-3 py-2 bg-indigo-600 text-white rounded text-sm">Envoyer un email</a>
                <a href="tel:+33123456789" className="px-3 py-2 border border-gray-200 rounded text-sm">Appeler</a>
              </div>
            </div>

            <div>
              <div className="font-semibold">Sécurité</div>
              <div className="text-xs text-gray-500 mt-1">Signalez toute activité suspecte immédiatement. Ne partagez jamais vos codes ou votre mot de passe.</div>
            </div>
          </div>

          <div className="mt-6 text-xs text-gray-400">
            Conseil : gardez l'application à jour et activez les notifications pour suivre vos opérations en temps réel.
          </div>
        </aside>
      </main>
    </div>
  );
}