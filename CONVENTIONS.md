# Convention de Codage et Bonnes Pratiques

Guidelines pour maintenir une base de code cohérente et facile à maintenir.

## React/Frontend

### Structure des Fichiers

```
src/
├── pages/          # Pages (routes principales)
├── components/     # Composants réutilisables
├── api/           # Appels API
├── auth/          # Authentification
├── assets/        # Images, fonts, etc.
├── App.jsx        # Composant principal
└── main.jsx       # Point d'entrée
```

### Nommage des Fichiers

- **Pages**: `PascalCase` + `Page` suffixe
  - `HomePage.jsx`, `BooksPage.jsx`, `BookDetailPage.jsx`
- **Composants**: `PascalCase`
  - `Header.jsx`, `BookCard.jsx`, `BookForm.jsx`
- **Fichiers d'API**: `camelCase` + `Api` suffixe
  - `booksApi.js`, `categoriesApi.js`

### Conventions React

#### Imports
```javascript
// Ordre des imports
import { useState, useEffect } from "react";              // React hooks
import { useNavigate, Link } from "react-router-dom";    // Router
import { getBooksApi } from "../api/booksApi";           // API
import BookCard from "../components/BookCard";           // Composants
import Alert from "../components/Alert";                 // Composants
import "./styles.css";                                   // Styles
```

#### Composants Fonctionnels
```javascript
function MyComponent({ prop1, prop2 }) {
  const [state, setState] = useState("");
  
  useEffect(() => {
    // Effect logic
  }, [dependencies]);
  
  return (
    <div>
      {/* JSX */}
    </div>
  );
}

export default MyComponent;
```

#### État et Props
```javascript
// Dessutructurez les props
function BookCard({ book, onDelete }) { }

// Utilisez useState pour les états simples
const [books, setBooks] = useState([]);

// Utilisez useEffect pour les effets secondaires
useEffect(() => {
  fetchBooks();
}, []);
```

### Gestion des Erreurs

```javascript
async function fetchData() {
  try {
    const data = await api.get("/endpoint");
    setData(data);
    setError("");
  } catch (err) {
    setError(err?.response?.data?.message || err?.message || "Erreur");
    console.error(err);
  }
}
```

### Tailwind CSS

#### Classes Utilitaires
```javascript
// ✅ Bon
<div className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">

// ❌ Mauvais
<div style={{ backgroundColor: "blue", color: "white" }}>
```

#### Couleurs Standards
- Primary: `blue-600/700`
- Success: `green-500/600`
- Error: `red-500/600`
- Warning: `yellow-500/600`
- Neutral: `gray-500/600`

## Backend / Node.js

### Structure des Fichiers

```
backend/
├── Controllers/     # Logique métier
├── Routes/         # Définition des routes
├── models/         # Modèles Mongoose
├── middleware/     # Middlewares (optionnel)
├── config/         # Configuration (optionnel)
├── server.js       # Point d'entrée
├── .env           # Variables d'environnement
└── package.json   # Dépendances
```

### Nommage

- **Files**: `camelCase.js` pour les utilitaires, `camelCase` pour les dossiers
- **Functions**: `camelCase`
  - `createProduct()`, `getAllCategories()`, `deleteBook()`
- **Exports**: `export const functionName`, `export default Class`

### Express Routes

```javascript
// routes/productRoutes.js
import express from "express";
import { getAllProducts, createProduct } from "../controllers/productControllers.js";

const router = express.Router();

router.get("/api/products", getAllProducts);
router.post("/api/products", createProduct);

export default router;
```

### Controllers

```javascript
// controllers/productControllers.js
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      message: "Erreur serveur", 
      error: error.message 
    });
  }
};
```

### Modèles Mongoose

```javascript
import mongoose from "mongoose";

const schema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Le nom est obligatoire"],
    trim: true,
    minlength: [3, "Minimum 3 caractères"]
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

const Model = mongoose.model("Model", schema);
export default Model;
```

### Error Handling

```javascript
// ✅ Bon - Réponses JSON cohérentes
res.status(400).json({ 
  message: "Message d'erreur clair",
  error: error.message 
});

// ❌ Mauvais - Texte simple
res.status(400).send("Erreur");
```

### Validation

```javascript
// Valider les données avant de traiter
const { name, email } = req.body;

if (!name || !email) {
  return res.status(400).json({ 
    message: "Nom et email sont obligatoires" 
  });
}
```

## Général - Tous les Fichiers

### Commentaires

```javascript
// ✅ Bon - Explique le "pourquoi", pas le "quoi"
// Fetch uniquement les livres de la catégorie sélectionnée
const books = await Product.find({ category: categoryId });

// ❌ Mauvais - Évite les commentaires évidents
// Assigner books à result (on voit déjà ça dans le code!)
const result = books;
```

### Noms de Variables

```javascript
// ✅ Bon - Noms clairs et explicites
const userBooks = [];
const isAuthenticated = true;
const handleDeleteBook = () => {};

// ❌ Mauvais - Noms vagues
const data = [];
const auth = true;
const handle = () => {};
```

### Longueur des Lignes

```javascript
// ✅ Bon - Lisible
const updated = await Product.findByIdAndUpdate(
  id, 
  { name, price }, 
  { new: true, runValidators: true }
);

// ❌ Mauvais - Trop long
const updated = await Product.findByIdAndUpdate(id, { name, price }, { new: true, runValidators: true });
```

### Async/Await

```javascript
// ✅ Bon
async function fetchData() {
  try {
    const data = await api.get("/endpoint");
    return data;
  } catch (error) {
    console.error(error);
  }
}

// ❌ Mauvais - Callback hell
api.get("/endpoint")
  .then(data => {
    // nested callbacks...
  })
  .catch(error => {
    // ...
  });
```

## Git Commit Messages

### Format
```
<type>: <subject>

<body>

<footer>
```

### Types
- `feat:` Nouvelle fonctionnalité
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Formatage du code
- `refactor:` Refactorisation de code
- `test:` Tests ajoutés
- `chore:` Configuration, dépendances

### Exemples
```
feat: Ajouter filtrage par catégorie
fix: Corriger l'affichage des dates
docs: Ajouter guide d'installation complet
refactor: Améliorer la gestion des erreurs
```

## Linting et Formatage

### ESLint (Frontend)
```bash
npm run lint
```

### Code Style
- Utiliser 2 espaces pour l'indentation
- Point-virgules obligatoires
- Guillemets simples pour les chaînes (généralement)

## Performance

### Frontend
- Utilisez `React.memo()` pour les composants sans props
- Utilisez `useCallback` pour optimiser les événements
- Lazyload les images si nécessaire
- Minimisez le nombre de re-renders

### Backend
- Utilisez `.lean()` pour les queries Mongoose si vous n'avez pas besoin de méthodes Mongoose
- Indexez les requêtes fréquentes
- Utilisez `.select()` pour limiter les champs retournés

## Sécurité

### Frontend
- Ne stockez jamais les tokens en localStorage (utiliser cookies httpOnly)
- Validez les inputs à la fois côté client ET serveur
- Utilisez HTTPS en production

### Backend
- Validez TOUTES les entrées utilisateur
- Utilisez les variables d'environnement pour les secrets
- Mettez à jour les dépendances régulièrement
- Utilisez les headers de sécurité (CORS, CSP, etc.)

## Ressources

- [Google JavaScript Style Guide](https://google.github.io/styleguide/javascriptguide.html)
- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- [React Best Practices](https://react.dev/learn)
- [Express Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)

---

**Rappel**: La cohérence est plus importante que la perfection.
Gardez le code lisible et maintenable pour l'équipe! 👥
