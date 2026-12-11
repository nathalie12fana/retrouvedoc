import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import { requireAdmin } from "@/lib/auth";
import { publicItem } from "@/lib/mask";
import { notifyMatches } from "@/lib/match";
import { cleanImage } from "@/lib/image";
import { DOC_TYPES } from "@/lib/constants";
import { serverError } from "@/lib/errors";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Recherche publique (données masquées) ; ?all=1 réservé à l'administrateur (données complètes).
export async function GET(req) {
  try {
    const p = new URL(req.url).searchParams;
    await connectDB();
    if (p.get("all")) {
      if (!(await requireAdmin())) return Response.json({ error: "Non autorisé" }, { status: 403 });
      const items = await Item.find().sort({ createdAt: -1 }).limit(500);
      return Response.json({
        items: items.map((i) => ({ ...publicItem(i), holderName: i.holderName, number: i.number, hasImage: !!i.preview })),
      });
    }
    const q = { status: { $ne: "recupere" } };
    if (p.get("type")) q.type = String(p.get("type"));
    if (p.get("number")) q.number = String(p.get("number")).trim();
    if (p.get("name")) q.holderName = new RegExp(esc(String(p.get("name")).trim()), "i");
    if (!p.get("type") && !p.get("number") && !p.get("name")) return Response.json({ items: [] });
    const items = await Item.find(q).sort({ date: -1 }).limit(50);
    return Response.json({ items: items.map(publicItem) });
  } catch (e) { return serverError(e); }
}

// Publication d'un document : administrateur uniquement.
export async function POST(req) {
  try {
    const admin = await requireAdmin();
    if (!admin) return Response.json({ error: "Réservé à l'administrateur." }, { status: 403 });
    const b = await req.json();
    if (!b.type || !String(b.holderName || "").trim() || !String(b.location || "").trim())
      return Response.json({ error: "Type, nom du titulaire et lieu requis." }, { status: 400 });
    if (!DOC_TYPES.includes(b.type)) return Response.json({ error: "Type de pièce invalide." }, { status: 400 });

    let image, preview;
    try {
      image = cleanImage(b.image, 900_000);
      preview = cleanImage(b.preview, 30_000);
    } catch {
      return Response.json({ error: "Image invalide ou trop lourde (formats JPEG, PNG ou WebP)." }, { status: 400 });
    }
    if (image && !preview) return Response.json({ error: "Miniature manquante." }, { status: 400 });

    await connectDB();
    const item = await Item.create({
      type: b.type,
      holderName: String(b.holderName).trim(),
      number: b.number ? String(b.number).trim() : undefined,
      location: String(b.location).trim(),
      date: b.date || undefined,
      status: b.status === "disponible" ? "disponible" : "retrouve",
      image, preview,
      agent: admin.id,
    });
    const notified = await notifyMatches(item);
    return Response.json({ id: String(item._id), notified });
  } catch (e) { return serverError(e); }
}
