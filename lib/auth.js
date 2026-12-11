import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

function secret() {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET manquant dans .env.local");
  return process.env.JWT_SECRET;
}

// Deux rôles seulement : "admin" et "usager" (le client). Tout le reste est traité comme client.
export const normalizeRole = (r) => (r === "admin" ? "admin" : "usager");
export const homeFor = (role) => (role === "admin" ? "/admin" : "/client");

// Lecture rapide de la session (cookie signé uniquement, sans accès base de données).
export async function getSession() {
  const token = (await cookies()).get("token")?.value;
  if (!token) return null;
  try {
    const s = jwt.verify(token, secret());
    return { ...s, role: normalizeRole(s.role) };
  } catch { return null; }
}

// Lecture sûre : on revérifie le compte et son rôle dans MongoDB.
// Un compte supprimé ou rétrogradé perd immédiatement ses droits, même avec un ancien cookie.
export async function getCurrentUser() {
  const s = await getSession();
  if (!s) return null;
  try {
    await connectDB();
    const u = await User.findById(s.id).select("name email role");
    if (!u) return null;
    return { id: String(u._id), name: u.name, email: u.email, role: normalizeRole(u.role) };
  } catch { return null; }
}

export async function requireAdmin() {
  const u = await getCurrentUser();
  return u?.role === "admin" ? u : null;
}

export async function startSession(user) {
  const role = normalizeRole(user.role);
  const token = jwt.sign(
    { id: String(user._id), role, name: user.name, email: user.email },
    secret(),
    { expiresIn: "7d" }
  );
  (await cookies()).set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function endSession() { (await cookies()).delete("token"); }
