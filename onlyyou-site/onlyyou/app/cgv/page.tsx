import type { Metadata } from "next";
import { Legal } from "../legal";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Conditions générales de vente" };
export default function Page() {
  return (
    <Legal title="Conditions générales de vente">
      <h2>1. Objet</h2>
      <p>Les présentes conditions encadrent la vente du service de promotion en ligne proposé par {site.legal.owner} ({site.name}) : mise en avant du projet du client sur les réseaux sociaux.</p>
      <h2>2. Prix et paiement</h2>
      <p>L&apos;offre {site.offer.name} coûte {site.offer.price} {site.offer.period}, TTC [ou « TVA non applicable, art. 293 B du CGI » si micro-entrepreneur]. Le paiement se fait en ligne via Whop. L&apos;abonnement se renouvelle chaque mois.</p>
      <h2>3. Résiliation</h2>
      <p>L&apos;abonnement est sans engagement. Le client peut l&apos;arrêter à tout moment depuis son compte Whop ; il prend fin à la fin du mois en cours.</p>
      <h2>4. Exécution du service</h2>
      <p>Le service démarre après réception du paiement et de la description du projet. {site.name} s&apos;engage sur les moyens mis en œuvre (publications, vidéos), pas sur un nombre précis de vues, d&apos;abonnés ou de ventes.</p>
      <h2>5. Contenus du client</h2>
      <p>Le client garantit qu&apos;il a le droit de faire promouvoir son projet et que celui-ci respecte la loi et les règles des plateformes. {site.name} peut refuser un projet illégal, trompeur ou choquant, et le rembourser.</p>
      <h2>6. Droit de rétractation</h2>
      <p>Le client dispose de 14 jours pour se rétracter. S&apos;il demande que le service commence avant la fin de ce délai, il reconnaît que le service déjà fourni reste dû. [À faire vérifier.]</p>
      <h2>7. Litiges</h2>
      <p>Les présentes conditions sont soumises au droit français. En cas de litige, le client peut recourir gratuitement à un médiateur de la consommation : [NOM DU MÉDIATEUR].</p>
      <h2>Contact</h2>
      <p>{site.contactEmail}</p>
    </Legal>
  );
}
