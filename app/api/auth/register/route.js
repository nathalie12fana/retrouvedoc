import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { startSession } from "@/lib/auth";
import { serverError } from "@/lib/errors";

// L'inscription publique crée UNIQUEMENT des comptes client.
// Le rôle n'est jamais lu dans la requête : impossible de s'auto-attribuer le rôle admin.
export async function POST(req) {
  try {
    const { name, email, password } = await req.json();
    const mail = String(email || "").trim().toLowerCase();
    if (!String(name || "").trim() || !mail || typeof password !== "string" || password.length < 8)
      return Response.json({ error: "Nom, e-mail et mot de passe (8 caractères minimum) requis." }, { status: 400 });

    await connectDB();
    if (await User.findOne({ email: mail }))
      return Response.json({ error: "Cet e-mail est déjà utilisé." }, { status: 409 });

    const user = await User.create({
      name: String(name).trim(),
      email: mail,
      password: await bcrypt.hash(password, 10),
      role: "usager",
    });
    await startSession(user);
    return Response.json({ role: "usager" });
  } catch (e) { return serverError(e); }
}
