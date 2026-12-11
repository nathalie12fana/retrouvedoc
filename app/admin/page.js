"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DOC_TYPES, STATUSES } from "@/lib/constants";
import { fileToImages } from "@/lib/imageClient";
import IdCard from "@/components/IdCard";

const empty = { type: DOC_TYPES[0], holderName: "", number: "", location: "", date: "", status: "retrouve" };
const REPORT = { open: "En attente", matched: "Correspondance", closed: "Clôturée" };
const fmt = (d) => (d ? new Date(d).toLocaleDateString("fr-FR") : "—");
const post = (url, body, method = "POST") => fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export default function Admin() {
  const [tab, setTab] = useState("docs");
  const [f, setF] = useState(empty);
  const [imgs, setImgs] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [items, setItems] = useState([]);
  const [ov, setOv] = useState(null);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const load = useCallback(async () => {
    try {
      const [a, b] = await Promise.all([fetch("/api/items?all=1"), fetch("/api/admin/overview")]);
      if ([a.status, b.status].some((s) => s === 401 || s === 403)) return router.replace("/login");
      setItems((await a.json()).items || []);
      setOv(await b.json());
    } catch { setError("Impossible de charger les données."); }
  }, [router]);
  useEffect(() => { load(); }, [load]);

  async function pickFile(e) {
    setError("");
    const file = e.target.files?.[0];
    if (!file) return setImgs(null);
    try { setImgs(await fileToImages(file)); }
    catch (err) { setImgs(null); setError(err.message); }
  }

  async function submit(e) {
    e.preventDefault(); setMsg(""); setError(""); setBusy(true);
    try {
      const r = await post("/api/items", { ...f, ...(imgs || {}) });
      const d = await r.json();
      if (!r.ok) return setError(d.error);
      setMsg(`Document publié. ${d.notified} client(s) prévenu(s).`);
      setF(empty); setImgs(null); setFileKey((k) => k + 1); load();
    } catch { setError("Erreur réseau."); }
    finally { setBusy(false); }
  }
  async function changeStatus(id, status) { await post(`/api/items/${id}`, { status }, "PATCH"); load(); }
  async function remove(id) {
    if (!confirm("Supprimer définitivement ce document ?")) return;
    await fetch(`/api/items/${id}`, { method: "DELETE" }); load();
  }

  const s = ov?.stats;
  const tabBtn = (id, label) => <button role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>;

  return (
    <div className="wrap">
      <h1>Tableau de bord administrateur</h1>
      <p className="lead">Publiez les documents retrouvés, suivez les déclarations et gérez les clients.</p>

      <div className="stats">
        <div className="stat"><b>{s?.items ?? "–"}</b><span>Documents publiés</span></div>
        <div className="stat"><b>{s?.disponible ?? "–"}</b><span>Disponibles au retrait</span></div>
        <div className="stat"><b>{s?.reports ?? "–"}</b><span>Déclarations de perte ({s?.open ?? 0} en attente)</span></div>
        <div className="stat"><b>{s?.clients ?? "–"}</b><span>Clients inscrits</span></div>
      </div>

      <div className="tabs" role="tablist">
        {tabBtn("docs", "Documents")}
        {tabBtn("reports", `Déclarations${s ? ` (${s.reports})` : ""}`)}
        {tabBtn("clients", `Clients${s ? ` (${s.clients})` : ""}`)}
      </div>

      {tab === "docs" && <>
        <h2>Publier un document retrouvé</h2>
        <form className="panel form" onSubmit={submit}>
          <label>Type de pièce<select value={f.type} onChange={set("type")}>{DOC_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label>Nom du titulaire<input required value={f.holderName} onChange={set("holderName")} /></label>
          <label>Numéro de la pièce<input value={f.number} onChange={set("number")} /></label>
          <label>Lieu ou service de dépôt<input required value={f.location} onChange={set("location")} /></label>
          <label>Date<input type="date" value={f.date} onChange={set("date")} /></label>
          <label>Statut<select value={f.status} onChange={set("status")}><option value="retrouve">Retrouvé</option><option value="disponible">Disponible</option></select></label>
          <label className="full">Photo de la pièce (recto)
            <input key={fileKey} type="file" accept="image/*" capture="environment" onChange={pickFile} />
          </label>
          {imgs && (
            <div className="full photo-preview">
              <img src={imgs.image} alt="Photo choisie" />
              <p className="meta">La photo lisible n'est visible que par vous. Le public ne voit qu'un aperçu flouté, illisible.</p>
            </div>
          )}
          {error && <p className="err full" role="alert">{error}</p>}
          <div className="full"><button className="btn" disabled={busy}>{busy ? "Publication…" : "Publier le document"}</button>{msg && <p className="ok">{msg}</p>}</div>
        </form>

        <h2>Tous les documents</h2>
        <div className="results">
          {items.length === 0 && <p className="empty">Aucune publication pour le moment.</p>}
          {items.map((i) => (
            <div className="card" key={i.id}>
              <div className="card-main">
                <div className="thumb">
                  {i.hasImage
                    ? <a href={`/api/items/${i.id}/image`} target="_blank" rel="noreferrer" title="Ouvrir la photo en grand"><img src={`/api/items/${i.id}/image`} alt={`Photo : ${i.type}`} loading="lazy" /></a>
                    : <IdCard variant="front" />}
                </div>
                <div>
                  <h3>{i.type} — {i.holderName}</h3>
                  <div className="meta">{i.number && `N° ${i.number} · `}{i.location} · {fmt(i.date)}</div>
                </div>
              </div>
              <div className="row-actions">
                <span className={`badge ${i.status}`}>{STATUSES[i.status]}</span>
                <select aria-label="Changer le statut" value={i.status} onChange={(e) => changeStatus(i.id, e.target.value)}>
                  {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
                <button className="btn ghost danger" onClick={() => remove(i.id)}>Supprimer</button>
              </div>
            </div>
          ))}
        </div>
      </>}

      {tab === "reports" && <>
        <h2>Déclarations de perte</h2>
        {!ov?.reports?.length ? <p className="empty">Aucune déclaration pour le moment.</p> : (
          <div className="table-wrap"><table>
            <thead><tr><th>Date</th><th>Pièce</th><th>Titulaire</th><th>N°</th><th>Client</th><th>Statut</th></tr></thead>
            <tbody>{ov.reports.map((r) => (
              <tr key={r.id}><td>{fmt(r.createdAt)}</td><td>{r.type}</td><td>{r.holderName}</td><td>{r.number || "—"}</td>
                <td>{r.userName}<br /><span className="meta">{r.userEmail}</span></td>
                <td><span className={`badge ${r.status}`}>{REPORT[r.status]}</span></td></tr>
            ))}</tbody>
          </table></div>
        )}
      </>}

      {tab === "clients" && <>
        <h2>Clients inscrits</h2>
        {!ov?.users?.length ? <p className="empty">Aucun client inscrit pour le moment.</p> : (
          <div className="table-wrap"><table>
            <thead><tr><th>Nom</th><th>E-mail</th><th>Inscrit le</th></tr></thead>
            <tbody>{ov.users.map((u) => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{fmt(u.createdAt)}</td></tr>)}</tbody>
          </table></div>
        )}
      </>}
    </div>
  );
}
