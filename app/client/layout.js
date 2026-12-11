import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mon espace — RetrouveDoc", robots: { index: false, follow: false } };

// Zone CLIENT : connexion obligatoire ; l'administrateur est renvoyé vers son tableau de bord.
export default async function ClientLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "admin") redirect("/admin");
  return children;
}
