"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode }) {
  const reg = mode === "register";
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      let d = {};
      try { d = await res.json(); } catch {}
      if (!res.ok) { setError(d.error || `Erreur serveur (code ${res.status}).`); return; }
      // Chaque rôle arrive sur SA page : l'administrateur au tableau de bord, le client à son espace.
      router.replace(d.role === "admin" ? "/admin" : "/client");
      router.refresh();
    } catch {
      setError("Impossible de joindre le serveur. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="wrap auth">
      <h1>{reg ? "Créer mon compte client" : "Se connecter"}</h1>
      <p className="lead auth-lead">{reg ? "Déclarez vos pièces perdues et soyez prévenu dès qu'elles sont retrouvées." : "Clients et administrateurs se connectent ici : vous êtes dirigé vers votre espace."}</p>
      <form className="panel form" onSubmit={submit}>
        {reg && <label className="full">Nom complet<input required autoComplete="name" value={f.name} onChange={set("name")} /></label>}
        <label className="full">E-mail<input type="email" required autoComplete="email" value={f.email} onChange={set("email")} /></label>
        <label className="full">Mot de passe<input type="password" required minLength={8} autoComplete={reg ? "new-password" : "current-password"} value={f.password} onChange={set("password")} /></label>
        {error && <p className="err full" role="alert">{error}</p>}
        <div className="full"><button className="btn" disabled={loading}>{loading ? "Patientez…" : reg ? "Créer mon compte" : "Se connecter"}</button></div>
      </form>
      <p className="switch">{reg ? <>Déjà un compte ? <Link href="/login">Se connecter</Link></> : <>Pas encore de compte ? <Link href="/register">Créer un compte client</Link></>}</p>
    </div>
  );
}
