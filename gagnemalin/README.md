# 🎉 GagneMalin - Version Professionnelle

Bienvenue dans GagneMalin, la plateforme #1 pour augmenter vos revenus en France!

## 🚀 Installation Rapide

### 1️⃣ Prérequis
- Node.js 18+ (télécharger de nodejs.org)
- Git installé
- Compte Supabase (gratuit sur supabase.com)
- Compte Vercel (gratuit sur vercel.com)

### 2️⃣ Installation

```bash
npm install
```

### 3️⃣ Configuration des variables d'environnement

```bash
1. Copie .env.example en .env.local
2. Remplis avec tes clés Supabase:
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```

### 4️⃣ Lancer en développement

```bash
npm run dev
```

Ouvre http://localhost:3000 dans ton navigateur!

---

## 📊 Structure du Projet

```
gagnemalin-pro/
├── app/
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── globals.css        # Styles globaux
│   ├── opportunites/page.tsx    # Page opportunités
│   └── pricing/page.tsx         # Page tarification
├── lib/
│   ├── supabase.ts       # Client Supabase
│   └── types.ts          # Types TypeScript
├── public/               # Assets statiques
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

---

## 🔧 Technologies Utilisées

- **Next.js 15** - Framework React
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling moderne
- **Supabase** - Backend & Base de données
- **Vercel** - Hosting

---

## 📋 Setup Supabase

1. Va sur supabase.com et crée un projet
2. Crée les tables SQL (voir guide ci-dessous)
3. Copie l'URL et la clé Anon dans .env.local

### SQL à exécuter dans Supabase:

```sql
-- Table opportunities
CREATE TABLE opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  gain_estimate DECIMAL(10, 2),
  time_estimate TEXT,
  difficulty TEXT,
  affiliate_link TEXT,
  premium_only BOOLEAN DEFAULT FALSE,
  country TEXT DEFAULT 'FR',
  source_name TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  premium_expiry TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insérer quelques opportunités de test:
INSERT INTO opportunities (title, category, description, gain_estimate, time_estimate, difficulty, affiliate_link, source_name, is_active)
VALUES
  ('SHEIN Cashback', 'cashback', 'Récupérez 8% sur vos achats SHEIN', 8.00, '5 min', 'easy', 'https://shein.com', 'Awin', TRUE),
  ('Sondage Tech & vous', 'missions', 'Testez un nouveau produit tech', 1.20, '10 min', 'easy', 'https://usertesting.com', 'UserTesting', TRUE),
  ('Uber Eats Livraison', 'jobs', 'Livrez des repas et gagnez par course', 25.00, '2h', 'medium', 'https://ubereats.com', 'Uber', TRUE);
```

---

## 🚀 Déploiement sur Vercel

1. Va sur vercel.com
2. Crée un nouveau projet depuis ton repo GitHub
3. Ajoute les variables d'environnement:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
4. Deploy!

C'est tout! Ton site sera live en quelques secondes.

---

## 📱 Fonctionnalités

✅ Page d'accueil magnifique avec hero section
✅ Page opportunités avec filtres de recherche
✅ Page tarification avec 3 plans
✅ Design moderne et responsive
✅ Animations fluides
✅ Base de données Supabase intégrée
✅ Variables d'environnement sécurisées
✅ Prêt pour la monétisation

---

## 🎯 Prochaines Étapes

1. **Remplir la BD** avec des opportunités réelles
2. **Ajouter l'authentification** (Supabase Auth)
3. **Intégrer les paiements** (Stripe)
4. **Lancer le marketing** (Facebook, TikTok, etc.)

---

## 📞 Support

Questions? Erreurs? Envoie un email à contact@gagnemalin.fr

---

## 📄 Licence

© 2025 GagneMalin. Tous droits réservés.
