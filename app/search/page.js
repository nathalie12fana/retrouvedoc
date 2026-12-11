"use client";
import { useEffect, useState } from "react";
import { DOC_TYPES } from "@/lib/constants";
import ResultCard from "@/components/ResultCard";

export default function Search() {
  const [f, setF] = useState({ type: "", name: "", number: "" });
  const [items, setItems] = useState(null);
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function run(values) {
    setLoading(true);
    const q = new URLSearchParams(Object.entries(values).filter(([, v]) => v));
    const d = await (await fetch("/api/items?" + q)).json();
    setItems(d.items || []); setLoading(false);
  }
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const init = { type: p.get("type") || "", name: p.get("name") || "", number: p.get("number") || "" };
    setF(init);
    if (init.type || init.name || init.number) run(init);
  }, []);

  return (
    <div className="wrap">
      <h1>Rechercher un document</h1>
      <p className="lead">Renseignez au moins un critère.</p>
      <form className="panel form" onSubmit={(e) => { e.preventDefault(); run(f); }}>
        <label>Type de pièce
          <select value={f.type} onChange={set("type")}><option value="">Tous les types</option>{DOC_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label>Nom du titulaire<input value={f.name} onChange={set("name")} placeholder="Ex. Jean Mballa" /></label>
        <label className="full">Numéro de la pièce<input value={f.number} onChange={set("number")} /></label>
        <div className="full"><button className="btn" disabled={loading}>{loading ? "Recherche…" : "Rechercher"}</button></div>
      </form>
      {items && (
        <div className="results">
          {items.length === 0 && <p className="empty">Aucun document trouvé. Déclarez votre perte pour être prévenu dès qu'il est publié.</p>}
          {items.map((i) => <ResultCard key={i.id} item={i} />)}
        </div>
      )}
    </div>
  );
}
