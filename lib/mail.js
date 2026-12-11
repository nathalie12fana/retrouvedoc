import nodemailer from "nodemailer";
export async function sendMail(to, subject, text) {
  if (!process.env.SMTP_HOST) { console.log(`[MAIL simulé] à ${to} : ${subject}\n${text}`); return; }
  const t = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: +process.env.SMTP_PORT || 587, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  await t.sendMail({ from: process.env.MAIL_FROM, to, subject, text });
}
