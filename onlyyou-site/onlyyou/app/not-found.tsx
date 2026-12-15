import Link from "next/link";
export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 pt-20">
      <p className="font-display text-7xl text-acid">404</p>
      <h1 className="mt-4 text-2xl font-bold">Cette page n&apos;existe pas.</h1>
      <Link href="/" className="mt-8 inline-flex rounded-xl bg-acid px-6 py-3 font-bold text-ink">Retour à l&apos;accueil</Link>
    </section>
  );
}
