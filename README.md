# RetrouveDoc

Next.js 15 (App Router) + React 19 + MongoDB (Mongoose).

## Lancer en local
1. `npm install`
2. Copier `.env.example` vers `.env.local` et renseigner `MONGODB_URI` (MongoDB Atlas ou local), `JWT_SECRET`, `AGENT_CODE`.
3. `npm run dev` puis ouvrir http://localhost:3000

## Utilisation
- Créez un compte **agent** (avec le code agent défini dans `.env.local`) pour publier des documents.
- Créez un compte **usager** pour rechercher et déclarer une perte.
- Sans configuration SMTP, les e-mails de notification s'affichent dans la console du serveur.

## Déploiement
Vercel : importez le dépôt et ajoutez les variables d'environnement. Autorisez l'IP de Vercel dans MongoDB Atlas (Network Access).
