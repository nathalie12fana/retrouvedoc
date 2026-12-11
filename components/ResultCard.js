import { STATUSES } from "@/lib/constants";
import IdCard from "./IdCard";

export default function ResultCard({ item }) {
  return (
    <div className="card">
      <div className="card-main">
        <div className="thumb" title={item.preview ? "Aperçu volontairement flouté" : "Pas de photo"}>
          {item.preview
            // Miniature illisible fournie par le serveur : la vraie photo n'est jamais envoyée au public.
            ? <img className="pix" src={item.preview} alt="Aperçu flouté du document" />
            : <IdCard variant="front" blur />}
        </div>
        <div>
          <h3>{item.type}</h3>
          <div className="meta">Titulaire : {item.holderName}{item.number && ` · N° ${item.number}`}</div>
          <div className="meta">Lieu : {item.location} · Publié le {new Date(item.date).toLocaleDateString("fr-FR")}</div>
        </div>
      </div>
      <span className={`badge ${item.status}`}>{STATUSES[item.status]}</span>
    </div>
  );
}
