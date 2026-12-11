// Transforme une erreur serveur en réponse JSON lisible (au lieu d'un bouton bloqué).
export function serverError(e) {
  console.error("[API]", e);
  const m = String(e?.message || "");
  let error = "Erreur serveur. Consultez le terminal.";
  if (m.includes("MONGODB_URI")) error = "MONGODB_URI manquant dans .env.local.";
  else if (m.includes("JWT_SECRET")) error = "JWT_SECRET manquant dans .env.local.";
  else if (/ECONNREFUSED|ServerSelection|querySrv|ENOTFOUND/i.test(m + e?.name)) error = "Base de données inaccessible : lancez MongoDB ou vérifiez MONGODB_URI.";
  return Response.json({ error }, { status: 500 });
}
