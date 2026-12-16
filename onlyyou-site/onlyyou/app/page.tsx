import { site } from "@/lib/site";

// Offre Pro : paiement Stripe
const pro = {
  name: "Pro",
  price: "20 €",
  period: "/ mois",
  payUrl: "https://buy.stripe.com/test_4gM00c4JZ1vXcRo53P2Ji00",
  items: [
    "Ton projet mis en avant 3 fois par semaine",
    "TikTok, Instagram, YouTube et Discord",
    "Vidéos sur mesure + mise en avant prioritaire",
    "Bilan chaque mois pour suivre tes résultats",
  ],
};

function PayButton({ label = "Lancer ma promo", href = "#offres" }: { label?: string; href?: string }) {
  return (
    <a
      href={href}
      className="flex w-full sm:inline-flex sm:w-auto items-center justify-center gap-3 rounded-xl bg-acid px-7 py-4 text-lg font-bold text-ink active:scale-[0.98] transition-transform"
    >
      {label} <span aria-hidden>→</span>
    </a>
  );
}

const benefits = [
  { n: "01", t: "Le bon public", d: "Pas juste des vues : des gens vraiment intéressés par ce que tu fais." },
  { n: "02", t: "Partout où ça compte", d: "TikTok, Instagram et YouTube. On va là où ton public passe son temps." },
  { n: "03", t: "Zéro prise de tête", d: "Tu nous expliques ton projet en 2 minutes. On s'occupe du reste." },
];

const kinds = ["Jeux", "Sites", "Applis", "Boutiques", "Chaînes YouTube", "Serveurs Discord"];

export default function Home() {
  return (
    <>
      {/* Accroche : la même phrase que dans les vidéos */}
      <section className="mx-auto max-w-5xl px-5 pt-12 pb-14 sm:pt-20">
        <p className="mb-5 inline-block rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase tracking-widest text-mute">
          Agence de promo en ligne
        </p>
        <h1 className="font-display text-[2.6rem] leading-[1.02] tracking-tight sm:text-7xl">
          Personne ne te connaît ?<br />
          <span className="text-acid">Plus pour longtemps.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-mute">{site.description}</p>
        <div className="mt-8"><PayButton /></div>
        <p className="mt-3 text-sm text-mute">Dès {site.offer.price} {site.offer.period} · sans engagement</p>
      </section>

      {/* La douleur */}
      <section className="border-y border-line bg-coal">
        <div className="mx-auto max-w-5xl px-5 py-12 grid gap-8 sm:grid-cols-[auto_1fr] sm:items-center">
          <p className="font-display text-6xl text-acid sm:text-8xl">0 vue</p>
          <p className="text-xl leading-snug">
            C&apos;est ce que fait un bon projet que personne ne voit.
            <span className="text-mute"> Tu as passé des semaines dessus. Il mérite mieux qu&apos;un compteur bloqué à zéro.</span>
          </p>
        </div>
      </section>

      {/* 3 bénéfices */}
      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="font-display text-3xl sm:text-4xl">Ce qu&apos;on fait pour toi</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.n} className="rounded-2xl border border-line p-6">
              <p className="font-display text-acid">{b.n}</p>
              <h3 className="mt-3 text-xl font-bold">{b.t}</h3>
              <p className="mt-2 text-mute">{b.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {kinds.map((k) => (
            <span key={k} className="rounded-full bg-coal px-3 py-1.5 text-sm text-mute">{k}</span>
          ))}
        </div>
      </section>

      {/* Offres */}
      <section id="offres" className="mx-auto max-w-5xl px-5 pb-6 scroll-mt-6">
        <h2 className="font-display text-3xl sm:text-4xl">Choisis ta formule</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            { ...site.offer, payUrl: site.payUrl, highlight: false, cta: "Je prends Standard" },
            { ...pro, highlight: true, cta: "Je passe en Pro" },
          ].map((o) => (
            <div
              key={o.name}
              className={`flex flex-col rounded-3xl p-6 sm:p-8 ${o.highlight ? "border-2 border-acid" : "border border-line"}`}
            >
              <div className="flex min-h-7 items-center justify-between gap-3">
                <p className={`text-sm font-semibold uppercase tracking-widest ${o.highlight ? "text-acid" : "text-mute"}`}>
                  Offre {o.name}
                </p>
                {o.highlight && (
                  <span className="rounded-full bg-acid px-3 py-1 text-xs font-bold text-ink">Le plus complet</span>
                )}
              </div>
              <p className="mt-2 font-display text-5xl">
                {o.price}<span className="text-xl text-mute"> {o.period}</span>
              </p>
              <ul className="mt-6 mb-8 space-y-3">
                {o.items.map((i) => (
                  <li key={i} className="flex gap-3"><span className="text-acid font-bold">✓</span>{i}</li>
                ))}
              </ul>
              <div className="mt-auto"><PayButton label={o.cta} href={o.payUrl} /></div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-mute">Paiement sécurisé. Sans engagement, tu peux arrêter à tout moment.</p>
      </section>
    </>
  );
}
