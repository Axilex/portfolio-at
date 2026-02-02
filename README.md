# Portfolio API - Vue 3 + TypeScript

Portfolio interactif présentant un CV Backend/DevOps sous forme d'API Client (inspiré de Bruno/Postman).

## 🚀 Démarrage rapide

```bash
# Installation des dépendances
npm install

# Lancer le serveur de développement (port 3000)
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview
```

## 📁 Structure du projet

```
portfolio-api/
├── src/
│   ├── app/
│   │   ├── main.ts              # Point d'entrée
│   │   ├── App.vue              # Composant racine
│   │   │
│   │   ├── features/            # Modules métier
│   │   │   ├── Sidebar/
│   │   │   │   ├── Sidebar.vue
│   │   │   │   ├── components/
│   │   │   │   │   ├── CollectionGroup.vue
│   │   │   │   │   └── CollectionItem.vue
│   │   │   │   ├── composables/
│   │   │   │   │   ├── useEndpoints.ts
│   │   │   │   │   └── mockData.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── RequestPanel/
│   │   │   │   ├── RequestPanel.vue
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   └── ResponsePanel/
│   │   │       ├── ResponsePanel.vue
│   │   │       └── index.ts
│   │   │
│   │   ├── shared/              # Code partagé
│   │   │   └── types/
│   │   │       └── index.ts
│   │   │
│   │   └── styles/
│   │       └── main.css         # Tailwind + styles globaux
│   │
│   └── tests/                   # Tests séparés
│
├── vite.config.ts
├── tsconfig.json
├── .oxlintrc.json
├── .prettierrc.json
└── package.json
```

## 🛠️ Technologies

- **Framework**: Vue 3 (Composition API) + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS v4
- **Linter**: Oxlint
- **Formatter**: Prettier
- **Tests**: Vitest + Vue Test Utils

## 📝 Scripts disponibles

```bash
# Développement
npm run dev              # Serveur dev sur port 3000

# Linting & Formatage
npm run lint             # Vérifier avec Oxlint
npm run lint:fix         # Corriger automatiquement
npm run format           # Formater avec Prettier
npm run format:check     # Vérifier le formatage
npm run check            # Lint + Format check

# Build
npm run build            # Build de production
npm run preview          # Prévisualiser le build

# Tests
npm run test:unit        # Tests unitaires
```

## 🎨 Architecture

### Principes

- **Separation of Concerns**: Logique métier séparée de l'UI
- **Feature-based**: Organisation par fonctionnalité (comme modules NestJS)
- **Composables**: Logique réutilisable avec Composition API
- **Type-safe**: TypeScript strict activé

### Naming conventions

- **Fichiers composants**: `PascalCase.vue` (ex: `Sidebar.vue`)
- **Composables**: `camelCase` avec préfixe `use` (ex: `useEndpoints.ts`)
- **Types**: `PascalCase` pour interfaces/types
- **Variables**: `camelCase`

## 🔧 Configuration

### Alias de paths

```typescript
'@/*'          → './src/app/*'
'@features/*'  → './src/app/features/*'
'@components/*' → './src/app/components/*'
'@shared/*'    → './src/app/shared/*'
```

### Tailwind CSS

Design system dark theme avec palette de couleurs personnalisée pour l'aspect API client.

## 📦 Fonctionnalités implémentées

- ✅ Sidebar avec collections d'endpoints
- ✅ Request Panel (méthode HTTP + URL)
- ✅ Response Panel avec syntax highlighting JSON
- ✅ Copier vers presse-papier
- ✅ Télécharger réponse en JSON
- ✅ 16 endpoints mockés (Profil, Expérience, Projets, Formation, Contact)
- ✅ Animations de chargement
- ✅ Design responsive

## 🚧 Roadmap

### Phase 2: Backend Integration

- [ ] NestJS API backend
- [ ] PostgreSQL + Prisma
- [ ] Vraies requêtes HTTP

### Phase 3: Features avancées

- [ ] Historique des requêtes
- [ ] Mode dark/light
- [ ] Export CSV

### Phase 4: DevOps

- [ ] Docker + Docker Compose
- [ ] CI/CD GitHub Actions
- [ ] Déploiement VPS

## 📚 Documentation

Consultez le **Portfolio Architecture Guide.pdf** pour:

- Architecture détaillée
- Conventions de code
- Workflow de développement
- Testing strategy

## 🤝 Contribution

```bash
# Créer une branche feature
git checkout -b feature/nom-feature

# Commits (Conventional Commits)
git commit -m "feat: add new feature"
git commit -m "fix: correct bug"
git commit -m "refactor: improve code"
```

## 📄 Licence

MIT
