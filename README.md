# Book Store - Application Web de Gestion de Livres

Une application web moderne pour la gestion, le parcours et l'achat de livres en ligne. Construite avec React, Node.js, MongoDB et Keycloak pour l'authentification.

## Caractéristiques

✅ **Gestion complète des livres** - Créer, lire, mettre à jour et supprimer des livres
✅ **Système de catégories** - Organiser les livres par catégories
✅ **Filtrage par catégorie** - Parcourir les livres par catégorie
✅ **Authentification Keycloak** - Connexion/inscription sécurisée
✅ **Design réactif** - Interface optimisée pour tous les appareils
✅ **Interface utilisateur moderne** - Utilisant Tailwind CSS

## Stack Technologique

### Frontend
- **React 19** - Bibliothèque UI
- **Vite** - Bundler moderne
- **React Router** - Routage
- **Tailwind CSS** - Framework CSS utilitaire
- **Axios** - Client HTTP
- **Keycloak JS** - Authentification

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM pour MongoDB
- **CORS** - Partage de ressources interdomaines

### Infrastructure
- **Docker Compose** - Conteneurisation
- **MongoDB** - Base de données
- **Mongo Express** - Interface d'administration MongoDB
- **Keycloak** - Serveur d'authentification

## Prérequis

- Node.js (v16+)
- npm ou yarn
- Docker et Docker Compose
- MongoDB (ou utiliser Docker)

## Installation

### 1. Cloner le projet

```bash
git clone <repository-url>
cd Book_Store
```

### 2. Configuration de la base de données

Démarrer MongoDB avec Docker Compose :

```bash
docker-compose up -d
```

Cela lancera :
- MongoDB sur `localhost:27017`
- Mongo Express sur `http://localhost:8081`
- Keycloak sur `http://localhost:8080`

### 3. Configuration du Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Le serveur backend sera disponible sur `http://localhost:3000`

### 4. Configuration du Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

## Structure du Projet

```
Book_Store/
├── backend/
│   ├── Controllers/
│   │   ├── productsControllers.js
│   │   └── categoryControllers.js
│   ├── Routes/
│   │   ├── productsRoutes.js
│   │   └── categoryRoutes.js
│   ├── models/
│   │   ├── Produits.js
│   │   └── Category.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── BooksPage.jsx
│   │   │   ├── BookDetailPage.jsx
│   │   │   ├── BookCreatePage.jsx
│   │   │   ├── BookEditPage.jsx
│   │   │   ├── AboutPage.jsx
│   │   │   └── NotFoundPage.jsx
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── BookCard.jsx
│   │   │   ├── BookList.jsx
│   │   │   ├── BookForm.jsx
│   │   │   ├── CategoryCard.jsx
│   │   │   ├── MainLayout.jsx
│   │   │   └── Alert.jsx
│   │   ├── api/
│   │   │   ├── axiosClient.js
│   │   │   ├── booksApi.js
│   │   │   └── categoriesApi.js
│   │   ├── auth/
│   │   │   └── keycloakProvider.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── docker-compose.yaml
```

## API Endpoints

### Produits (Livres)
- `GET /api/products` - Récupérer tous les livres
- `GET /api/products?categoryId=<id>` - Récupérer les livres par catégorie
- `GET /api/products/:id` - Récupérer un livre par ID
- `POST /api/products` - Créer un nouveau livre
- `PUT /api/products/:id` - Mettre à jour un livre
- `DELETE /api/products/:id` - Supprimer un livre

### Catégories
- `GET /api/categories` - Récupérer toutes les catégories
- `GET /api/categories/:id` - Récupérer une catégorie par ID
- `POST /api/categories` - Créer une nouvelle catégorie
- `PUT /api/categories/:id` - Mettre à jour une catégorie
- `DELETE /api/categories/:id` - Supprimer une catégorie

## Utilisation

### Parcourir les livres
1. Allez sur la page "Livres"
2. Utilisez le filtre de catégories pour affiner votre recherche
3. Cliquez sur "Détails" pour voir plus d'informations sur un livre

### Ajouter un livre
1. Cliquez sur "+ Ajouter un Livre"
2. Remplissez le formulaire avec les informations du livre
3. Sélectionnez une catégorie
4. Cliquez sur "Créer le livre"

### Modifier un livre
1. Trouvez le livre à modifier
2. Cliquez sur "Modifier"
3. Modifiez les informations
4. Cliquez sur "Enregistrer les modifications"

### Supprimer un livre
1. Trouvez le livre à supprimer
2. Cliquez sur "Supprimer"

## Configuration Keycloak

Pour configurer l'authentification avec Keycloak :

1. Accédez à `http://localhost:8080`
2. Connectez-vous avec `admin / admin`
3. Créez un nouveau realm
4. Créez un client public
5. Configurez les redirect URIs

Mettez à jour le fichier `frontend/src/auth/keycloakProvider.jsx` avec vos paramètres Keycloak.

## Améliorations Apportées

✅ Design UI moderne avec Tailwind CSS
✅ Navigation responsive avec Header amélioré
✅ Cartes de livres avec meilleur design
✅ Formulaires stylisés et validés
✅ Filtrage par catégorie
✅ Messages de succès/erreur visuels
✅ Pages détaillées pour chaque livre
✅ Page "À propos" complète
✅ Page 404 personnalisée
✅ Footer amélioré
✅ Meilleure gestion des erreurs
✅ Layout flexbox pour un meilleur responsive

## Troubleshooting

### Le backend ne se connecte pas à MongoDB
- Assurez-vous que Docker est en fonctionnement
- Vérifiez que `docker-compose up -d` a été exécuté
- Vérifiez l'URL de connexion dans `.env`

### Le frontend ne peut pas accéder au backend
- Vérifiez que le serveur backend est en cours d'exécution sur le port 3000
- Vérifiez les paramètres CORS dans `backend/server.js`

### Les styles CSS ne s'appliquent pas
- Assurez-vous que Tailwind CSS est installé
- Redémarrez le serveur de développement frontend

## Scripts Disponibles

### Backend
```bash
npm run dev      # Démarrer en mode développement avec Nodemon
npm start        # Démarrer en production
```

### Frontend
```bash
npm run dev      # Démarrer le serveur de développement
npm run build    # Créer une build de production
npm run preview  # Prévisualiser la build de production
npm run lint     # Exécuter ESLint
```

## Licence

ISC

## Support

Pour toute question ou problème, veuillez créer une issue dans le repository.

---

**Dernière mise à jour:** Avril 2026
