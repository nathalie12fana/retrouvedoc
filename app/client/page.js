"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DOC_TYPES } from "@/lib/constants";
import ResultCard from "@/components/ResultCard";

const LABEL = { open: "En attente", matched: "Correspondance trouvée", closed: "Clôturée" };

export default function Client() {
  const [f, setF] = useState({ type: DOC_TYPES[0], holderName: "", number: "" });
  const [reports, setReports] = useState([]);
  const [name, setName] = useState("");
  const [matches, setMatches] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function load() {
    const r = await fetch("/api/lost");
    if (r.status === 401 || r.status === 403) return router.replace("/login");
    setReports((await r.json()).reports || []);
  }
  useEffect(() => {
    load();
    fetch("/api/me").then((r) => r.json()).then((d) => setName(d.user?.name || ""));
  }, []);

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const r = await fetch("/api/lost", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const d = await r.json();
      if (!r.ok) return setError(d.error);
      setMatches(d.matches); setF({ ...f, holderName: "", number: "" }); load();
    } catch { setError("Erreur réseau."); }
    finally { setBusy(false); }
  }

  return (
    <div className="wrap">
      <h1>Mon espace{name && <span className="hello"> — Bonjour {name.split(" ")[0]}</span>}</h1>
      <p className="lead">Déclarez une pièce perdue : nous vous écrivons dès qu'un document correspondant est publié.</p>

      <h2>Déclarer une pièce perdue</h2>
      <form className="panel form" onSubmit={submit}>
        <label>Type de pièce<select value={f.type} onChange={set("type")}>{DOC_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Nom du titulaire<input required value={f.holderName} onChange={set("holderName")} /></label>
        <label className="full">Numéro de la pièce (si vous le connaissez)<input value={f.number} onChange={set("number")} /></label>
        {error && <p className="err full" role="alert">{error}</p>}
        <div className="full"><button className="btn" disabled={busy}>{busy ? "Envoi…" : "Déclarer la perte"}</button></div>
      </form>
      {matches && (
        <div className="results">
          {matches.length
            ? <><p className="ok">Un document correspond déjà à votre déclaration :</p>{matches.map((i) => <ResultCard key={i.id} item={i} />)}</>
            : <p className="ok">Déclaration enregistrée. Aucun document correspondant pour l'instant.</p>}
        </div>
      )}

      <h2>Mes déclarations</h2>
      <div className="results">
        {reports.length === 0 && <p className="empty">Aucune déclaration pour le moment. <Link href="/search" className="inline">Rechercher un document</Link></p>}
        {reports.map((r) => (
          <div className="report" key={r._id}>
            <div className="card">
              <div><h3>{r.type}</h3><div className="meta">{r.holderName} · déclarée le {new Date(r.createdAt).toLocaleDateString("fr-FR")}</div></div>
              <span className={`badge ${r.status}`}>{LABEL[r.status]}</span>
            </div>
            {r.matches?.length > 0 && <div className="results sub">{r.matches.map((i) => <ResultCard key={i.id} item={i} />)}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
