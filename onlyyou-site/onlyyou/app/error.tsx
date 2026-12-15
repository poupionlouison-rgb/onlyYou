"use client";
import Link from "next/link";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <section className="mx-auto max-w-2xl px-5 pt-20">
      <h1 className="font-display text-4xl">Oups, un souci.</h1>
      <p className="mt-4 text-mute">Ce n&apos;est pas de ta faute. Réessaie ou reviens à l&apos;accueil.</p>
      <div className="mt-8 flex gap-3">
        <button onClick={reset} className="rounded-xl bg-acid px-6 py-3 font-bold text-ink">Réessayer</button>
        <Link href="/" className="rounded-xl border border-line px-6 py-3 font-bold">Accueil</Link>
      </div>
    </section>
  );
}
