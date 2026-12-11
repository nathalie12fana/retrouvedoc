import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { getSession, homeFor } from "@/lib/auth";

export default async function Page() {
  const s = await getSession();
  if (s) redirect(homeFor(s.role));
  return <AuthForm mode="register" />;
}
