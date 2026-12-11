import LostReport from "@/models/LostReport";
import Item from "@/models/Item";
import { sendMail } from "@/lib/mail";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const orClause = (o) => {
  const c = [];
  if (o.number) c.push({ number: o.number });
  if (o.holderName) c.push({ holderName: new RegExp(`^${esc(o.holderName)}$`, "i") });
  return c;
};

// Un document est publié : prévenir les usagers qui l'ont déclaré perdu.
export async function notifyMatches(item) {
  const reports = await LostReport.find({ status: "open", type: item.type, $or: orClause(item) }).populate("user", "email name");
  for (const r of reports) {
    r.status = "matched"; await r.save();
    await sendMail(r.user.email, "Votre document a peut-être été retrouvé",
      `Bonjour ${r.user.name},\n\nUn document (${item.type}) correspondant à votre déclaration a été publié.\nLieu : ${item.location}\n\nConnectez-vous à RetrouveDoc et présentez une pièce d'identité à ce service pour le récupérer.`);
  }
  return reports.length;
}

// Une perte est déclarée : chercher parmi les documents déjà publiés.
export async function findItemsFor(report) {
  return Item.find({ type: report.type, status: { $ne: "recupere" }, $or: orClause(report) });
}
