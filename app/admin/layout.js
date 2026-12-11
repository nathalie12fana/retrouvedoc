import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Administration — RetrouveDoc", robots: { index: false, follow: false } };

// Zone ADMIN : vérifiée côté serveur, dans la base de données, avant tout affichage.
export default async function AdminLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/client"); // un client n'a JAMAIS accès ici
  return children;
}
