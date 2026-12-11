// Crée (ou met à jour) le compte ADMINISTRATEUR dans MongoDB :  npm run seed
// C'est la seule façon de créer un admin : l'inscription publique ne crée que des clients.
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const uri = process.env.MONGODB_URI;
if (!uri) { console.error("❌ MONGODB_URI manquant dans .env.local"); process.exit(1); }

const email = (process.env.ADMIN_EMAIL || "admin@mail.com").toLowerCase();
const usingDefaultPassword = !process.env.ADMIN_PASSWORD;
const password = process.env.ADMIN_PASSWORD || "Admin12345";

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  const now = new Date();
  await mongoose.connection.db.collection("users").updateOne(
    { email },
    {
      $set: { name: "Administrateur", password: await bcrypt.hash(password, 10), role: "admin", service: "Administration", updatedAt: now },
      $setOnInsert: { email, createdAt: now },
    },
    { upsert: true }
  );
  console.log(`✅ Compte administrateur prêt : ${email}`);
  if (usingDefaultPassword) console.warn("⚠️  Mot de passe par défaut utilisé (Admin12345). Définissez ADMIN_EMAIL et ADMIN_PASSWORD dans .env.local avant la mise en ligne !");
} catch (e) {
  console.error("❌ Connexion MongoDB impossible :", e.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
