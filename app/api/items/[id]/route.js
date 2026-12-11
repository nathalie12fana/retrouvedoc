import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import { requireAdmin } from "@/lib/auth";
import { serverError } from "@/lib/errors";

async function guard(params) {
  if (!(await requireAdmin())) return { res: Response.json({ error: "Non autorisé" }, { status: 403 }) };
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return { res: Response.json({ error: "Introuvable" }, { status: 404 }) };
  await connectDB();
  return { id };
}

export async function PATCH(req, { params }) {
  try {
    const g = await guard(params);
    if (g.res) return g.res;
    const { status } = await req.json();
    if (!["retrouve", "disponible", "recupere"].includes(status))
      return Response.json({ error: "Statut invalide" }, { status: 400 });
    const item = await Item.findByIdAndUpdate(g.id, { status }, { new: true });
    return item ? Response.json({ ok: true }) : Response.json({ error: "Introuvable" }, { status: 404 });
  } catch (e) { return serverError(e); }
}

export async function DELETE(_req, { params }) {
  try {
    const g = await guard(params);
    if (g.res) return g.res;
    const item = await Item.findByIdAndDelete(g.id);
    return item ? Response.json({ ok: true }) : Response.json({ error: "Introuvable" }, { status: 404 });
  } catch (e) { return serverError(e); }
}
