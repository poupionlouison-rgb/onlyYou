import { site } from "@/lib/site";

function PayButton({ label = "Lancer ma promo" }: { label?: string }) {
  return (
    <a
      href={site.payUrl}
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
        <p className="mt-3 text-sm text-mute">{site.offer.price} {site.offer.period} · sans engagement</p>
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

      {/* Offre */}
      <section id="offre" className="mx-auto max-w-5xl px-5 pb-6">
        <div className="rounded-3xl border-2 border-acid p-6 sm:p-10 sm:flex sm:items-end sm:justify-between sm:gap-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-acid">Offre {site.offer.name}</p>
            <p className="mt-2 font-display text-5xl">
              {site.offer.price}<span className="text-xl text-mute"> {site.offer.period}</span>
            </p>
            <ul className="mt-6 space-y-3">
              {site.offer.items.map((i) => (
                <li key={i} className="flex gap-3"><span className="text-acid font-bold">✓</span>{i}</li>
              ))}
            </ul>
          </div>
          <div className="mt-8 sm:mt-0 sm:w-64"><PayButton label="Je me lance" /></div>
        </div>
        <p className="mt-3 text-center text-sm text-mute">Paiement sécurisé par Whop. Tu peux arrêter à tout moment.</p>
      </section>
    </>
  );
}
