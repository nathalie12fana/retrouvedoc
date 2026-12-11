import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { startSession, normalizeRole } from "@/lib/auth";
import { serverError } from "@/lib/errors";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    await connectDB();
    const user = await User.findOne({ email: String(email || "").trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(String(password || ""), user.password)))
      return Response.json({ error: "E-mail ou mot de passe incorrect." }, { status: 401 });
    await startSession(user);
    return Response.json({ role: normalizeRole(user.role) });
  } catch (e) { return serverError(e); }
}
