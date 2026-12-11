import { connectDB } from "@/lib/db";
import LostReport from "@/models/LostReport";
import { getSession } from "@/lib/auth";
import { publicItem } from "@/lib/mask";
import { findItemsFor } from "@/lib/match";
import { DOC_TYPES } from "@/lib/constants";
import { serverError } from "@/lib/errors";

// Espace client : chaque client ne voit que SES déclarations.
async function clientSession() {
  const s = await getSession();
  if (!s) return { res: Response.json({ error: "Connexion requise" }, { status: 401 }) };
  if (s.role !== "usager") return { res: Response.json({ error: "Réservé aux clients." }, { status: 403 }) };
  return { s };
}

export async function GET() {
  try {
    const g = await clientSession();
    if (g.res) return g.res;
    await connectDB();
    const reports = await LostReport.find({ user: g.s.id }).sort({ createdAt: -1 }).lean();
    const out = [];
    for (const r of reports) {
      const matches = r.status === "closed" ? [] : (await findItemsFor(r)).map(publicItem);
      out.push({ _id: String(r._id), type: r.type, holderName: r.holderName, number: r.number, status: r.status, createdAt: r.createdAt, matches });
    }
    return Response.json({ reports: out });
  } catch (e) { return serverError(e); }
}

export async function POST(req) {
  try {
    const g = await clientSession();
    if (g.res) return g.res;
    const b = await req.json();
    if (!b.type || !String(b.holderName || "").trim()) return Response.json({ error: "Type et nom du titulaire requis." }, { status: 400 });
    if (!DOC_TYPES.includes(b.type)) return Response.json({ error: "Type de pièce invalide." }, { status: 400 });
    await connectDB();
    const report = await LostReport.create({ user: g.s.id, type: b.type, holderName: String(b.holderName).trim(), number: b.number ? String(b.number).trim() : undefined });
    const found = await findItemsFor(report);
    if (found.length) { report.status = "matched"; await report.save(); }
    return Response.json({ matches: found.map(publicItem) });
  } catch (e) { return serverError(e); }
}
