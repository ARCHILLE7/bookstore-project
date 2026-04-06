# Guide d'Installation et de Configuration

## Prérequis Système

Avant de démarrer, assurez-vous d'avoir les éléments suivants installés:

- **Node.js** v16 ou supérieur - [Télécharger](https://nodejs.org/)
- **npm** ou **yarn** (généralement inclus avec Node.js)
- **Docker** et **Docker Compose** - [Télécharger](https://www.docker.com/products/docker-desktop)
- **Git** (optionnel, pour cloner le projet)

Vérifiez les versions installées:
```bash
node --version
npm --version
docker --version
docker-compose --version
```

## Étape 1: Préparation du Projet

### Option A: Cloner depuis un repo Git
```bash
git clone <repository-url>
cd Book_Store
```

### Option B: Utiliser les fichiers existants
Assurez-vous que la structure du projet est:
```
Book_Store/
├── backend/
├── frontend/
├── docker-compose.yaml
└── README.md
```

## Étape 2: Configuration de la Base de Données

### Démarrer les services Docker

Naviguez dans le répertoire racine du projet et exécutez:

```bash
docker-compose up -d
```

Cela va lancer:
- **MongoDB** (127.0.0.1:27017)
- **Mongo Express** (http://localhost:8081)
- **Keycloak** (http://localhost:8080)

Vérifiez que les conteneurs sont en cours d'exécution:
```bash
docker-compose ps
```

Vous devriez voir trois conteneurs avec le statut "Up".

### Vérifier la connexion à MongoDB

Accédez à Mongo Express: http://localhost:8081

Vous devriez voir une interface d'administration MongoDB.

## Étape 3: Configuration du Backend

### Installer les dépendances

```bash
cd backend
npm install
```

### Configurer les variables d'environnement

Créez ou mettez à jour le fichier `.env`:

```bash
cp .env.example .env
```

Vérifiez le contenu du fichier `.env`:
```
DB_URL="mongodb://127.0.0.1:27017/db_store"
SECRET_KEY="your-secret-key-here"
PORT=3000
NODE_ENV=development
```

### Démarrer le serveur backend

**Mode développement avec auto-reload:**
```bash
npm run dev
```

**Mode production:**
```bash
npm start
```

Vous devriez voir le message:
```
Serveur en fonctionnement sur http://localhost:3000
Connecté à MongoDB
Catégories de base initialisées
```

Vérifiez que le serveur fonctionne:
```bash
curl http://localhost:3000/health
```

Vous devriez recevoir: `{"status":"ok","message":"Serveur en ligne"}`

## Étape 4: Configuration du Frontend

### Installer les dépendances

Ouvrez un nouveau terminal et naviguez vers le dossier frontend:

```bash
cd frontend
npm install
```

### Configurer les variables d'environnement

```bash
cp .env.example .env
```

Vérifiez le contenu du fichier `.env`:
```
VITE_API_URL=http://localhost:3000
```

### Démarrer le serveur frontend

```bash
npm run dev
```

Vous devriez voir:
```
  VITE v... dev server running at:

  ➜  Local:   http://localhost:5173/
```

## Étape 5: Accéder à l'Application

Ouvrez votre navigateur et accédez à:
- **Application**: http://localhost:5173
- **Mongo Express** (Admin BD): http://localhost:8081
- **Keycloak** (Authentification): http://localhost:8080

## Configuration de Keycloak (Optionnel mais Recommandé)

### Accéder à Keycloak

1. Allez sur http://localhost:8080
2. Cliquez sur "Administration Console"
3. Connectez-vous avec:
   - Username: `admin`
   - Password: `admin`

### Créer un Realm

1. Cliquez sur "Realms" dans le menu gauche
2. Cliquez sur "Create realm"
3. Entrez le nom: `book-store`
4. Cliquez sur "Create"

### Créer un Client

1. Allez à "Clients" → "Create client"
2. Configurer:
   - **Client ID**: `book-store`
   - **Client type**: Public (par défaut)
3. Cliquez sur "Save"
4. Dans l'onglet "Access settings":
   - **Root URL**: `http://localhost:5173`
   - **Valid redirect URIs**: `http://localhost:5173/*`
   - **Web origins**: `http://localhost:5173`
5. Cliquez sur "Save"

### Mettre à jour la Configuration du Frontend

Mettez à jour le fichier `frontend/src/auth/keycloakProvider.jsx`:

```javascript
const keycloakConfig = {
  url: 'http://localhost:8080',
  realm: 'book-store',  // Le realm que vous avez créé
  clientId: 'book-store'  // Le client que vous avez créé
};
```

## Démarrer l'Application Complète

### Option 1: Démarrer manuellement (3 terminaux)

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

Terminal 3 - Docker (une seule fois):
```bash
docker-compose up -d
```

### Option 2: Démarrer automatiquement (Recommandé)

À partir du répertoire racine:

```bash
npm install
npm run dev
```

Cela lancera le backend et le frontend en parallèle.

## Tester l'Application

### 1. Accédez à la page d'accueil
- Naviguez vers http://localhost:5173
- Vous devriez voir la page d'accueil avec un message de bienvenue

### 2. Parcourez les livres
- Cliquez sur "Livres" dans la navigation
- Vous devriez voir une liste vide (aucun livre créé encore)

### 3. Créez un livre
- Cliquez sur "+ Ajouter un Livre"
- Remplissez le formulaire:
  - Titre: "Mon Premier Livre"
  - Auteur: "Jean Dupont"
  - Prix: 19.99
  - Catégorie: "Roman"
- Cliquez sur "Créer le livre"
- Vous devriez voir un message de succès

### 4. Consultez la base de données
- Allez sur http://localhost:8081
- Naviguez vers `db_store` → `prods`
- Vous devriez voir le livre créé

## Dépannage

### Le backend ne démarre pas
```bash
# Vérifiez les ports
netstat -tulpn | grep 3000

# Vérifiez MongoDB
docker-compose logs mongodb

# Redémarrez les conteneurs
docker-compose restart
```

### Le frontend ne se connecte pas au backend
- Vérifiez que le backend est en cours d'exécution: http://localhost:3000/health
- Vérifiez les paramètres CORS dans `backend/server.js`
- Vérifiez l'URL de l'API dans `frontend/.env`

### Erreur de connexion MongoDB
```bash
# Vérifiez l'état des conteneurs
docker-compose ps

# Consultez les logs
docker-compose logs mongodb

# Redémarrez mongoDB
docker-compose restart mongodb
```

### Tailwind CSS ne s'applique pas
- Assurez-vous que `@import "tailwindcss";` est en haut de `index.css`
- Redémarrez le serveur frontend
- Nettoyez le cache du navigateur (Ctrl+Shift+Delete)

### Port déjà en utilisation
```bash
# Linux/Mac - Trouver le processus sur le port 3000 (par exemple)
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Arrêter l'Application

### Arrêter les services Docker
```bash
docker-compose down
```

### Arrêter les serveurs (dans les terminaux)
- Terminal backend: `Ctrl+C`
- Terminal frontend: `Ctrl+C`

## Ressources Utiles

- [Documentation React](https://react.dev)
- [Documentation React Router](https://reactrouter.com)
- [Documentation Tailwind CSS](https://tailwindcss.com)
- [Documentation Express](https://expressjs.com)
- [Documentation MongoDB](https://docs.mongodb.com)
- [Documentation Keycloak](https://www.keycloak.org/documentation)

## Support

Si vous rencontrez des problèmes:

1. Consultez le fichier [README.md](./README.md)
2. Vérifiez les logs des conteneurs Docker
3. Consultez la console du navigateur (F12)
4. Vérifiez les logs du terminal du serveur backend

Bon développement! 🚀
