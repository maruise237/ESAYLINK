# EsayLink

Une plateforme moderne de gestion de liens personnalisés construite avec Next.js et Supabase.

## 🚀 Fonctionnalités

- **Gestion de profils** : Créez et personnalisez votre profil public
- **Liens personnalisés** : Ajoutez, modifiez et organisez vos liens
- **Intégration Lygos** : Support des paiements via l'API Lygos
- **Thèmes personnalisables** : Interface adaptable selon vos préférences
- **Analytiques** : Suivez les clics et les statistiques de vos liens
- **Authentification sécurisée** : Connexion via Supabase Auth

## 🛠️ Technologies utilisées

- **Frontend** : Next.js 14, React, TypeScript
- **Styling** : Tailwind CSS
- **Backend** : Supabase (Base de données PostgreSQL + Auth)
- **Paiements** : API Lygos
- **Déploiement** : Vercel

## 📦 Installation

1. Clonez le repository :
```bash
git clone https://github.com/maruise237/ESAYLINK.git
cd ESAYLINK
```

2. Installez les dépendances :
```bash
npm install
```

3. Configurez les variables d'environnement :
```bash
cp .env.example .env.local
```

Ajoutez vos clés Supabase et Lygos dans `.env.local`

4. Lancez le serveur de développement :
```bash
npm run dev
```

5. Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur

## 🗄️ Base de données

Le projet utilise Supabase avec les migrations SQL dans le dossier `supabase/migrations/`.

Pour appliquer les migrations :
```bash
npx supabase db reset
```

## 📁 Structure du projet

```
src/
├── app/                 # Pages Next.js (App Router)
├── components/          # Composants React réutilisables
├── hooks/              # Hooks personnalisés
├── lib/                # Utilitaires et services
├── types/              # Définitions TypeScript
└── utils/              # Fonctions utilitaires
```

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou soumettre une pull request.

## 📄 Licence

Ce projet est sous licence MIT.

## 👨‍💻 Auteur

Créé par [maruise237](https://github.com/maruise237)