import { getSession } from "@/lib/auth";
export async function GET() {
  const s = await getSession();
  return Response.json({ user: s ? { name: s.name, role: s.role } : null });
}
