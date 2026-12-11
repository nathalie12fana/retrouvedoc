import Link from "next/link";
import QuickSearch from "@/components/QuickSearch";
import IdCard from "@/components/IdCard";

export default function Home() {
  return (
    <div className="wrap">
      <section className="band">
        <div className="hero">
          <div>
            <h1>Votre document est peut-être déjà retrouvé.</h1>
            <p className="lead">Vérifiez en ligne si votre pièce est disponible dans un bureau ou un service, sans vous déplacer pour rien.</p>
            <QuickSearch />
            <p className="hint">Gratuit, sans compte pour rechercher.</p>
          </div>
          <div className="cards-wrap">
            <div className="cards-stack">
              <IdCard variant="back" className="back" />
              <IdCard variant="front" className="front" />
              <span className="badge disponible flag">Disponible</span>
            </div>
            <span className="caption">Illustration : spécimen de carte d'identité</span>
          </div>
        </div>
      </section>

      <h2>Comment ça marche</h2>
      <div className="steps">
        <div className="step"><div className="ico">📋</div><b>Le service publie</b><p>L'administrateur déclare le document retrouvé ou disponible, avec sa photo.</p></div>
        <div className="step"><div className="ico">🔎</div><b>Vous recherchez</b><p>Par type de pièce, nom ou numéro. Déclarez aussi votre perte pour être prévenu.</p></div>
        <div className="step"><div className="ico">✉️</div><b>Vous êtes prévenu</b><p>Dès qu'une pièce correspond, vous recevez un e-mail avec le lieu de retrait.</p></div>
      </div>

      <section className="example">
        <div className="example-img">
          <IdCard variant="front" blur />
          <span className="caption dark">Photo floutée pour le public</span>
        </div>
        <div>
          <h2>Exemple de résultat</h2>
          <div className="panel">
            <div className="ticket-top"><b>Carte d'identité</b><span className="badge disponible">Disponible</span></div>
            <dl className="ex-dl">
              <dt>Titulaire</dt><dd>Jean M.</dd>
              <dt>Numéro</dt><dd>••••••42</dd>
              <dt>Lieu</dt><dd>Mairie, état civil</dd>
            </dl>
            <div className="ex-foot">Retrait au guichet avec une pièce d'identité</div>
          </div>
        </div>
      </section>

      <section className="privacy">
        <div>
          <h2>Vos données restent protégées</h2>
          <p className="lead" style={{ color: "var(--ink)" }}>Ce sont des pièces d'identité : le site n'affiche que le minimum.</p>
        </div>
        <ul>
          <li>👤 <span>Nom partiel uniquement (« Jean M. »)</span></li>
          <li>🔒 <span>Numéro masqué, seuls les 2 derniers chiffres visibles</span></li>
          <li>🪪 <span>Photo de la pièce floutée, lisible uniquement par l'administrateur</span></li>
          <li>🏢 <span>Remise au guichet après vérification d'identité</span></li>
        </ul>
      </section>

      <section className="cta">
        <div><h2>Vous avez perdu une pièce ?</h2><p>Créez votre espace client et soyez prévenu dès qu'elle est retrouvée.</p></div>
        <div className="actions"><Link href="/register" className="btn amber">Créer mon espace client</Link><Link href="/search" className="btn light">Voir la recherche</Link></div>
      </section>
    </div>
  );
}
