# Task Manager - Test Technique Terrakodo

> Application complète de gestion de tâches développée avec **Angular 19**, **NgRx Store**, et **Tailwind CSS**.

[![Angular](https://img.shields.io/badge/Angular-19-red.svg)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![NgRx](https://img.shields.io/badge/NgRx-19-purple.svg)](https://ngrx.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan.svg)](https://tailwindcss.com/)

---

## 📋 Table des Matières

- [Aperçu](#-aperçu)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies](#-technologies)
- [Installation](#-installation)
- [Utilisation](#-utilisation)
- [Architecture](#-architecture)
- [Documentation](#-documentation)
- [Captures d'écran](#-captures-décran)

---

## 🎯 Aperçu

Cette application a été développée dans le cadre d'un test technique Angular de 2h30. Elle démontre :

- ✅ **Gestion d'état avec NgRx** - Architecture Redux complète
- ✅ **Standalone Components** - API moderne d'Angular 19
- ✅ **Reactive Forms** - Validation robuste
- ✅ **Auth Guard** - Protection des routes
- ✅ **Tailwind CSS** - Design moderne et responsive
- ✅ **TypeScript Strict Mode** - Code type-safe

### Démo Rapide

1. **Login** avec n'importe quel email valide
2. **Créer** des tâches avec titre, description, priorité (1-5), et date d'échéance
3. **Modifier** ou **supprimer** des tâches
4. **Marquer** comme complétées
5. **Logout** efface toutes les tâches

---

## ✨ Fonctionnalités

### 🔐 Authentification Mock
- Formulaire de connexion avec validation d'email
- Stockage dans NgRx Store
- Guard pour routes protégées
- Redirection automatique

### 📝 Gestion des Tâches (CRUD Complet)
- **Créer** une tâche avec :
  - Titre (min 3 caractères)
  - Description (min 5 caractères)
  - Priorité (1-5)
  - Date d'échéance
- **Modifier** une tâche existante
- **Supprimer** avec confirmation
- **Toggle** statut (en cours ↔ complété)
- Distinction visuelle entre états

### 🎨 UI/UX
- Design moderne avec Tailwind CSS
- Responsive (mobile, tablet, desktop)
- Animations fluides
- Validation en temps réel
- Messages d'erreur contextuels
- États vides avec illustrations
- Couleurs par priorité :
  - 1 (Very Low) - Gris
  - 2 (Low) - Bleu
  - 3 (Medium) - Jaune
  - 4 (High) - Orange
  - 5 (Very High) - Rouge

### 🗄️ NgRx Store
- Actions typées
- Reducers purs
- Selectors mémorisés
- DevTools intégré
- Cross-slice effects (tasks cleared on logout)

---

## 🛠️ Technologies

| Technologie | Version | Utilisation |
|------------|---------|-------------|
| **Angular** | 19.2.0 | Framework principal |
| **TypeScript** | 5.7.2 | Langage (strict mode) |
| **NgRx Store** | 19.x | Gestion d'état |
| **NgRx DevTools** | 19.x | Debugging |
| **Tailwind CSS** | 3.4.0 | Styling |
| **RxJS** | 7.8.0 | Programmation réactive |

---

## 🚀 Installation

### Prérequis
- Node.js 20+ 
- npm 9+

### Étapes

```bash
# Cloner le projet (si nécessaire)
cd TestTechnique-Terrakodo

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm start

# Ouvrir dans le navigateur
# http://localhost:4200
```

### Commandes Disponibles

```bash
# Développement
npm start                  # Lance ng serve
ng serve --port 4300      # Port personnalisé

# Build
npm run build             # Build production
ng build                  # Build avec Angular CLI

# Tests
npm test                  # Lance les tests unitaires
ng test                   # Tests avec Karma

# Autres
npm run watch             # Build en mode watch
```

---

## 💻 Utilisation

### 1. Page de Connexion

```
http://localhost:4200
```

- Entrer un email valide (ex: `user@example.com`)
- Cliquer sur "Sign In"
- Redirection automatique vers `/tasks`

### 2. Gérer les Tâches

#### Créer une tâche
1. Cliquer "+ Add New Task"
2. Remplir le formulaire
3. Soumettre

#### Modifier une tâche
1. Cliquer "Edit" sur une tâche
2. Modifier les champs
3. Soumettre

#### Compléter une tâche
- Cliquer "✓ Complete"
- Tâche déplacée vers "Completed Tasks"

#### Supprimer une tâche
- Cliquer "Delete"
- Confirmer dans le dialogue

### 3. Redux DevTools

1. Installer [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools)
2. F12 → Onglet Redux
3. Observer les actions et l'état

---

## 🏗️ Architecture

### Structure du Projet

```
src/app/
├── models/                    # Interfaces TypeScript
│   ├── task.model.ts         # Interface Task
│   └── user.model.ts         # Interface User
│
├── store/                    # NgRx Store
│   ├── auth/                 # Slice Authentification
│   │   ├── auth.state.ts    # Définition de l'état
│   │   ├── auth.actions.ts  # Actions (login, logout)
│   │   ├── auth.reducer.ts  # Reducer pur
│   │   └── auth.selectors.ts # Selectors mémorisés
│   │
│   └── tasks/               # Slice Tâches
│       ├── tasks.state.ts   # Définition de l'état
│       ├── tasks.actions.ts # Actions CRUD
│       ├── tasks.reducer.ts # Reducer pur
│       └── tasks.selectors.ts # Selectors filtrés
│
├── guards/                  # Route Guards
│   └── auth.guard.ts       # Protection /tasks
│
├── pages/                  # Composants Pages
│   ├── login/             # Page de connexion
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.scss
│   │
│   └── tasks/            # Page des tâches
│       ├── tasks.component.ts
│       ├── tasks.component.html
│       └── tasks.component.scss
│
├── app.component.ts      # Composant racine
├── app.config.ts        # Configuration NgRx
└── app.routes.ts        # Définition des routes
```

### Flux de Données (NgRx)

```
Component
   │
   ├─ dispatch(action) ──> Store
   │                         │
   │                         ├─> Reducer (pure function)
   │                         │      │
   │                         │      └─> New State
   │                         │
   └─ select(selector) <─────┘
         │
         └─> Observable
               │
               └─> async pipe ──> Template
```

### Principes Appliqués

1. **Single Source of Truth** - État centralisé dans le Store
2. **Immutability** - Reducers retournent nouveau state
3. **Unidirectional Data Flow** - Flux de données prévisible
4. **Separation of Concerns** - Responsabilités claires
5. **Type Safety** - TypeScript strict mode

---

**Développé avec ❤️ pour Terrakodo**


