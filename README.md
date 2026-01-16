# Portfolio Développeur Full-Stack

![Work in Progress](https://img.shields.io/badge/status-work%20in%20progress-yellow)

Portfolio moderne et professionnel développé avec React, Vite et Tailwind CSS.

## 🚀 Fonctionnalités

- ✨ Design moderne avec animations fluides (Framer Motion)
- 🌓 Mode sombre/clair avec persistance
- 📱 100% responsive (desktop, tablette, mobile)
- 🎨 Palette de couleurs émeraude (#10B981, #059669)
- ⚡ Performances optimisées avec Vite
- 🔍 SEO-friendly
- 📊 Indicateur de progression de scroll
- 🎯 Sections complètes : Hero, Stats, À propos, Compétences, Portfolio, Parcours, Langues, Contact

## 🛠️ Technologies

- **React 18** - Bibliothèque UI
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Animations fluides
- **React Icons** - Bibliothèque d'icônes
- **React Intersection Observer** - Animations au scroll

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build de production
npm run preview
```

## 🎨 Personnalisation

### Couleurs

Les couleurs principales sont définies dans `tailwind.config.js` :
- `emerald-primary`: #10B981
- `emerald-dark`: #059669
- `emerald-light`: #34D399

### Contenu

Modifiez les données dans chaque composant :
- `src/components/Hero.jsx` - Section hero
- `src/components/Stats.jsx` - Statistiques
- `src/components/Portfolio.jsx` - Projets
- `src/components/Timeline.jsx` - Parcours
- `src/components/Skills.jsx` - Compétences
- `src/components/Languages.jsx` - Langues
- `src/components/Contact.jsx` - Informations de contact

### Formulaire de contact

Pour activer le formulaire de contact, configurez EmailJS ou Formspree dans `src/components/Contact.jsx`.

## 📝 Structure du projet

```
src/
├── components/          # Composants React
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Stats.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Portfolio.jsx
│   ├── Timeline.jsx
│   ├── Languages.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── ScrollProgress.jsx
│   └── ThemeToggle.jsx
├── App.jsx             # Composant principal
├── main.jsx            # Point d'entrée
└── index.css           # Styles globaux
```

## 🌐 Déploiement

Le site est 100% statique et peut être déployé sur :
- Vercel
- Netlify
- GitHub Pages
- Tout hébergeur statique

```bash
npm run build
# Le dossier `dist` contient les fichiers à déployer
```

## 📄 Licence

MIT
