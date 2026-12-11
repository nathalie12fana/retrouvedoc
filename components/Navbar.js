"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const router = useRouter();

  useEffect(() => { fetch("/api/me").then((r) => r.json()).then((d) => setUser(d.user)).catch(() => setUser(null)); setOpen(false); }, [path]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null); router.push("/"); router.refresh();
  }
  const link = (href, label) => <Link href={href} className={path === href ? "active" : ""}>{label}</Link>;

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand"><Logo /><span>RetrouveDoc</span></Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? "links open" : "links"}>
          {link("/", "Accueil")}
          {link("/search", "Rechercher un document")}
          {user?.role === "usager" && link("/client", "Mon espace")}
          {user?.role === "admin" && link("/admin", "Administration")}
          <span className="spacer" />
          {user ? (
            <>
              <span className="who">{user.role === "admin" && <b className="role-tag">Admin</b>}{user.name}</span>
              <button className="btn ghost" onClick={logout}>Se déconnecter</button>
            </>
          ) : (
            <>
              {link("/login", "Se connecter")}
              <Link href="/register" className="btn">Créer un compte</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
