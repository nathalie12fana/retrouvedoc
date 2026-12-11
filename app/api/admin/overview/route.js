import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Item from "@/models/Item";
import LostReport from "@/models/LostReport";
import { requireAdmin } from "@/lib/auth";
import { serverError } from "@/lib/errors";

// Statistiques + clients + déclarations : administrateur uniquement.
export async function GET() {
  try {
    if (!(await requireAdmin())) return Response.json({ error: "Non autorisé" }, { status: 403 });
    await connectDB();
    const [clients, items, retrouve, disponible, recupere, reports, open, matched, users, list] = await Promise.all([
      User.countDocuments({ role: { $ne: "admin" } }),
      Item.countDocuments(),
      Item.countDocuments({ status: "retrouve" }),
      Item.countDocuments({ status: "disponible" }),
      Item.countDocuments({ status: "recupere" }),
      LostReport.countDocuments(),
      LostReport.countDocuments({ status: "open" }),
      LostReport.countDocuments({ status: "matched" }),
      User.find({ role: { $ne: "admin" } }).select("name email createdAt").sort({ createdAt: -1 }).limit(200),
      LostReport.find().sort({ createdAt: -1 }).limit(200).populate("user", "name email"),
    ]);
    return Response.json({
      stats: { clients, items, retrouve, disponible, recupere, reports, open, matched },
      users: users.map((u) => ({ id: String(u._id), name: u.name, email: u.email, createdAt: u.createdAt })),
      reports: list.map((r) => ({
        id: String(r._id), type: r.type, holderName: r.holderName, number: r.number, status: r.status,
        createdAt: r.createdAt, userName: r.user?.name || "—", userEmail: r.user?.email || "—",
      })),
    });
  } catch (e) { return serverError(e); }
}
