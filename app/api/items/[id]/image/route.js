import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import { requireAdmin } from "@/lib/auth";
import { parseDataUrl } from "@/lib/image";
import { serverError } from "@/lib/errors";

export async function GET(_req, { params }) {
  try {
    if (!(await requireAdmin())) return Response.json({ error: "Non autorisé" }, { status: 403 });
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return Response.json({ error: "Introuvable" }, { status: 404 });
    await connectDB();
    const item = await Item.findById(id).select("+image");
    const img = parseDataUrl(item?.image);
    if (!img) return Response.json({ error: "Aucune image" }, { status: 404 });
    return new Response(img.buffer, {
      headers: { "Content-Type": img.mime, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
    });
  } catch (e) { return serverError(e); }
}
