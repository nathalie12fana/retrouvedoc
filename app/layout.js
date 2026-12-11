import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const font = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "RetrouveDoc — Vérifiez en ligne si votre document est retrouvé",
  description: "Vérifiez si votre pièce est retrouvée ou disponible, sans vous déplacer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={font.className}>
        <Navbar />
        <main>{children}</main>
        <footer className="foot">RetrouveDoc — seules les informations minimales sont affichées. Une pièce d'identité est exigée à la remise.</footer>
      </body>
    </html>
  );
}
