# Configuration Keycloak - Instructions de Setup

## Prérequis

- Docker et Docker Compose (pour exécuter Keycloak)
- Node.js 14+ (pour le backend)
- React 19+ (pour le frontend)

## 1. Démarrer Keycloak avec Docker

### Utiliser docker-compose (recommandé)

Créez un fichier `docker-compose-keycloak.yml`:

```yaml
version: '3.8'

services:
  keycloak:
    image: quay.io/keycloak/keycloak:latest
    container_name: keycloak-server
    environment:
      KEYCLOAK_ADMIN: admin
      KEYCLOAK_ADMIN_PASSWORD: admin
      KC_DB: postgres
      KC_DB_URL: jdbc:postgresql://postgres:5432/keycloak
      KC_DB_USERNAME: keycloak
      KC_DB_PASSWORD: keycloak
    ports:
      - "8080:8080"
    command:
      - start-dev
    depends_on:
      - postgres
    volumes:
      - keycloak_data:/opt/keycloak/data

  postgres:
    image: postgres:15
    container_name: postgres-keycloak
    environment:
      POSTGRES_USER: keycloak
      POSTGRES_PASSWORD: keycloak
      POSTGRES_DB: keycloak
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  keycloak_data:
  postgres_data:
```

Lancez Keycloak:
```bash
docker-compose -f docker-compose-keycloak.yml up -d
```

**Accédez à la console d'administration**: http://localhost:8080/admin
- Username: `admin`
- Password: `admin`

## 2. Configuration initiale de Keycloak

### Créer le Realm

1. Cliquez sur "Create Realm" 
2. Name: `bookstore-realm`
3. Cliquez "Create"

### Créer le Client Frontend

1. Allez à "Clients" > "Create client"
2. Configurez comme suit:
   - Client ID: `bookstore-frontend`
   - Client Protocol: `openid-connect`
   - Click "Next"
3. Dans l'onglet "Capability config":
   - Client authentication: OFF (car c'est une SPA publique)
   - Standard flow: ON
   - Implicit flow: OFF
4. Click "Save"
5. Dans l'onglet "Access URLs":
   - Root URL: `http://localhost:5173`
   - Home URL: `http://localhost:5173/accueil`
   - Valid redirect URIs: `http://localhost:5173/*`
   - Web origins: `http://localhost:5173`
   - Admin URL: `http://localhost:5173`

### Créer des Rôles

1. Allez à "Realm Roles" > "Create role"
2. Créez les rôles suivants:
   - `admin`: Administrateur avec accès complet
   - `user`: Utilisateur standard
   - `moderator`: Modérateur

### Créer des Utilisateurs

1. Allez à "Users" > "Create new user"
2. Exemple d'utilisateur test:
   - Username: `john.doe`
   - Email: `john@example.com`
   - First name: `John`
   - Last name: `Doe`
   - Click "Create"

3. Onglet "Credentials": Définir un mot de passe
   - Cliquez "Set password"
   - Entrez un mot de passe (ex: `password123`)
   - Temporaire: OFF

4. Onglet "Role mapping": Assigner les rôles
   - Select role: `user` et/ou `admin`

### Configurer le Mail (optionnel)

Pour activer la confirmation par email:

1. Allez à "Realm settings" > "Email"
2. Configurez le serveur SMTP:
   ```
   Host: smtp.gmail.com
   Port: 587
   From: noreply@bookstore.com
   Enable TLS: ON
   Username: your-email@gmail.com
   Password: your-app-password
   ```

## 3. Variables d'Environnement

### Backend (.env)
```
PORT=3000
DB_URL="mongodb://127.0.0.1:27017/db_store"
KEYCLOAK_URL="http://localhost:8080"
KEYCLOAK_REALM="bookstore-realm"
NODE_ENV="development"
```

### Frontend (.env.local ou variables dans keycloack.js)
```
VITE_KEYCLOAK_URL=http://localhost:8080
VITE_KEYCLOAK_REALM=bookstore-realm
VITE_KEYCLOAK_CLIENT_ID=bookstore-frontend
```

## 4. Tester l'authentification

### Accéder à l'application
1. Frontend: http://localhost:5173
2. Vous serez redirigé vers Keycloak pour la connexion
3. Utilisez les identifiants créés (ex: john.doe / password123)

### Tester l'API

```bash
# 1. Obtenir un token
TOKEN=$(curl -s -X POST \
  'http://localhost:8080/realms/bookstore-realm/protocol/openid-connect/token' \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d 'client_id=bookstore-frontend&grant_type=password&username=john.doe&password=password123' \
  | jq -r '.access_token')

echo "Token: $TOKEN"

# 2. Utiliser le token pour accéder à l'API
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:3000/api/products
```

## 5. Configuration pour la production

### Sécurité
- Changez les mots de passe par défaut
- Utilisez HTTPS en production
- Configurez les CORS correctement
- Utilisez des variables d'environnement sensibles

### Performance
- Utilisez une base de données PostgreSQL ou MySQL
- Configurez un reverse proxy (Nginx)
- Activez la mise en cache

### Base de données

Remplacez SQLite par PostgreSQL:

```yaml
services:
  keycloak:
    environment:
      KC_DB: postgres
      KC_DB_URL: jdbc:postgresql://postgres:5432/keycloak
      KC_DB_USERNAME: keycloak
      KC_DB_PASSWORD: keycloak_password_secure
```

## 6. Dépannage courant

### Erreur "Invalid token" ou "Token signature invalid"
- Vérifiez que Keycloak est en cours d'exécution
- Vérifiez l'URL de Keycloak dans les fichiers de configuration
- Videz le cache du navigateur

### Erreur CORS
Assurez-vous que le frontend est dans "Web origins":
- Allez à Keycloak > Clients > bookstore-frontend > Settings
- Sous "Web Origins", ajoutez `http://localhost:5173`

### Utilisateur ne peut pas se connecter
1. Vérifiez que le mot de passe est correct
2. Assurez-vous que l'utilisateur a des rôles assignés
3. Vérifiez que l'utilisateur est activé

### MongoDB ne se connecte pas
```bash
# Vérifier que MongoDB est en cours d'exécution
mongosh

# Créer la base de données
use db_store
db.createCollection("test")
```

## 7. Commandes Docker utiles

```bash
# Démarrer
docker-compose -f docker-compose-keycloak.yml up -d

# Arrêter
docker-compose -f docker-compose-keycloak.yml down

# Logs
docker-compose -f docker-compose-keycloak.yml logs -f keycloak

# Redémarrer
docker-compose -f docker-compose-keycloak.yml restart keycloak
```

## 8. Intégration avec l'application

### L'authentification fonctionne automatiquement:

1. **KeycloakProvider** initialise Keycloak au démarrage
2. **ProtectedRoute** redirige les utilisateurs non authentifiés
3. **axiosClient** ajoute le token à chaque requête
4. **Middleware backend** valide le token

Aucune configuration supplémentaire n'est nécessaire!

## 9. Ressources utiles

- [Keycloak - Getting Started](https://www.keycloak.org/getting-started/)
- [Keycloak - Docker](https://www.keycloak.org/getting-started/getting-started-docker)
- [OpenID Connect](https://openid.net/connect/)
- [JWT Debugger](https://jwt.io/)
