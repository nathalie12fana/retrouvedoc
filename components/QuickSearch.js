"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { DOC_TYPES } from "@/lib/constants";

export default function QuickSearch() {
  const [type, setType] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();
  function go(e) {
    e.preventDefault();
    const q = new URLSearchParams(Object.entries({ type, name }).filter(([, v]) => v));
    router.push("/search" + (q.toString() ? "?" + q : ""));
  }
  return (
    <form className="quick" onSubmit={go}>
      <select aria-label="Type de pièce" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Type de pièce</option>{DOC_TYPES.map((t) => <option key={t}>{t}</option>)}
      </select>
      <input aria-label="Nom du titulaire" placeholder="Nom du titulaire" value={name} onChange={(e) => setName(e.target.value)} />
      <button className="btn amber">Rechercher</button>
    </form>
  );
}
