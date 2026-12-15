import type { Metadata } from "next";
import { Legal } from "../legal";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Politique de confidentialité" };
export default function Page() {
  return (
    <Legal title="Politique de confidentialité">
      <h2>Qui est responsable ?</h2>
      <p>{site.legal.owner} ({site.name}), joignable à {site.contactEmail}.</p>
      <h2>Quelles données ?</h2>
      <ul>
        <li>Le nom et l&apos;e-mail donnés lors du paiement (gérés par Whop).</li>
        <li>Les informations sur ton projet que tu nous envoies.</li>
        <li>Des statistiques de visite anonymes, sans cookie publicitaire.</li>
      </ul>
      <h2>Pourquoi ?</h2>
      <p>Pour te fournir le service, te contacter à son sujet et savoir combien de visiteurs deviennent clients. Rien n&apos;est revendu.</p>
      <h2>Combien de temps ?</h2>
      <p>Pendant l&apos;abonnement, puis 3 ans maximum, sauf obligation légale (factures : 10 ans).</p>
      <h2>Tes droits</h2>
      <p>Tu peux demander à voir, corriger ou supprimer tes données en écrivant à {site.contactEmail}. Tu peux aussi saisir la CNIL (cnil.fr).</p>
    </Legal>
  );
}
