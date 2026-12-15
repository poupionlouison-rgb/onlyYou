import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Merci", robots: { index: false } };

export default function Merci() {
  const href = site.briefUrl
    ? site.briefUrl
    : `mailto:${site.contactEmail}?subject=${encodeURIComponent("Mon projet pour OnlyYou")}&body=${encodeURIComponent(
        "Nom du projet :\nLien :\nÀ qui il s'adresse :\nRéseaux voulus (TikTok, Instagram, YouTube) :\n"
      )}`;
  return (
    <section className="mx-auto max-w-2xl px-5 pt-16">
      <p className="font-display text-acid text-lg">Paiement reçu ✓</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">Bienvenue chez OnlyYou.</h1>
      <p className="mt-5 text-lg text-mute">
        Dernière étape, 2 minutes : décris-nous ton projet pour qu&apos;on prépare ta première promo.
      </p>
      <a href={href} className="mt-8 flex w-full sm:w-auto sm:inline-flex items-center justify-center rounded-xl bg-acid px-7 py-4 text-lg font-bold text-ink">
        Décrire mon projet →
      </a>
      <p className="mt-6 text-sm text-mute">Un souci ? Écris-nous à {site.contactEmail}.</p>
    </section>
  );
}
