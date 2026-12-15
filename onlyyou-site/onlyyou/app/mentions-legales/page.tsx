import type { Metadata } from "next";
import { Legal } from "../legal";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Mentions légales" };
export default function Page() {
  const l = site.legal;
  return (
    <Legal title="Mentions légales">
      <h2>Éditeur du site</h2>
      <p>{l.owner}, {l.status}<br />SIRET : {l.siret}<br />Adresse : {l.address}<br />Contact : {site.contactEmail}</p>
      <h2>Directeur de la publication</h2>
      <p>{l.owner}</p>
      <h2>Hébergement</h2>
      <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
      <h2>Propriété intellectuelle</h2>
      <p>Les textes, le logo et le design de ce site appartiennent à {site.name}. Toute reproduction sans accord est interdite.</p>
    </Legal>
  );
}
