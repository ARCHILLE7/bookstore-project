# Guide d'Authentification Keycloak - Book Store

## Vue d'ensemble

Ce projet utilise **Keycloak** comme système de gestion d'identité et d'accès (IAM). Tous les utilisateurs doivent se connecter via Keycloak avant d'accéder aux ressources protégées.

## Architecture de sécurité

### Frontend (React)
- **KeycloakProvider**: Enveloppe l'application et gère l'authentification
- **ProtectedRoute**: Composant pour protéger les routes nécessitant l'authentification
- **axiosClient**: Intercepteur pour ajouter automatiquement le token JWT aux requêtes API

### Backend (Node.js/Express)
- **Middleware d'authentification**: Vérifie le token JWT de Keycloak
- **Vérification des tokens**: Les clés publiques de Keycloak sont téléchargées et cachées
- **Routes protégées**: Les endpoints `/api/products` nécessitent une authentification valide

## Configuration Keycloak

### Realm
- **Nom**: `bookstore-realm`
- **URL**: `http://localhost:8080`

### Client Frontend
- **Client ID**: `bookstore-frontend`
- **Type**: Public (SPA)
- **Redirect URI**: `http://localhost:5173/*`
- **Web Origins**: `http://localhost:5173`

## Variables d'environnement

### Backend (.env)
```
KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=bookstore-realm
```

### Frontend (.env ou vite.config.js)
```
VITE_KEYCLOAK_URL=http://localhost:8080
VITE_KEYCLOAK_REALM=bookstore-realm
VITE_KEYCLOAK_CLIENT_ID=bookstore-frontend
```

## Flux d'authentification

### 1. **Accès initial**
L'utilisateur accède à `http://localhost:5173/accueil` (HomePage)

### 2. **Vérification d'authentification**
- Si l'utilisateur n'est pas authentifié, la HomePage affiche un bouton "Se Connecter"
- Les routes `/products`, `/products/edit`, etc. sont protégées par ProtectedRoute

### 3. **Connexion/Inscription**
L'utilisateur clique sur "Se Connecter" → Redirection vers Keycloak
- Peut se connecter avec des identifiants existants
- Ou créer un nouveau compte

### 4. **Token JWT**
Une fois authentifié, Keycloak émet un token JWT contenant:
- `sub`: Identifiant unique de l'utilisateur
- `preferred_username`: Nom d'utilisateur
- `email`: Adresse email
- `realm_access.roles`: Rôles de l'utilisateur

### 5. **Accès aux ressources protégées**
- Le token est automatiquement envoyé dans chaque requête API
- Le backend valide le token avant de répondre
- Si le token est expiré, l'utilisateur est redirigé vers la connexion

## Endpoints API protégés

Tous les endpoints `/api/products/*` nécessitent un token valide:

```
GET    /api/products              - Lister les livres
GET    /api/products/:id          - Détails d'un livre
POST   /api/products              - Créer un livre
PUT    /api/products/:id          - Modifier un livre
DELETE /api/products/:id          - Supprimer un livre
POST   /api/products/:id/like     - Aimer un livre
```

**En-tête requis**:
```
Authorization: Bearer <token_jwt>
```

## Rôles et permissions

### Rôles disponibles dans Keycloak
- `user`: Utilisateur standard (accès de lecture)
- `admin`: Administrateur (accès création, modification, suppression)
- `realm-admin`: Super administrateur

### Vérification des rôles
Dans le composant Header, les éléments sont affichés selon l'authentification:
```jsx
{isAuth && (
  <>
    {/* Menu visible seulement si authentifié */}
  </>
)}
```

## Gestion des sessions

### Expiration du token
- Les tokens Keycloak expirent après un délai (par défaut 5 minutes)
- Un token de rafraîchissement (refresh_token) permet de renouveler l'accès sans reconnecter

### Déconnexion
L'utilisateur peut se déconnecter via le bouton "Déconnexion" dans le header:
```jsx
keycloak.logout({ redirectUri: window.location.origin })
```

## Configuration Keycloak (Admin Console)

1. **Accéder à Keycloak**: `http://localhost:8080/admin`
2. **Créer le realm**: `bookstore-realm`
3. **Créer le client**: `bookstore-frontend`
   - Client Protocol: openid-connect
   - Access Type: public
   - Standard Flow: ON
   - Implicit Flow: OFF
4. **Configurer les rôles**:
   - Créer `admin` et `user` comme rôles du realm
5. **Créer des utilisateurs**:
   - Username, Email, Password
   - Assigner les rôles appropriés

## Dépannage

### Le token n'est pas envoyé
Vérifier que keycloak.token existe dans axiosClient:
```javascript
console.log(keycloak.token); // Doit afficher le token JWT
```

### Erreur 401 Unauthorized
- Token expiré: Se reconnecter
- Token invalide: Vérifier la signature
- Realm/Client ID incorrect: Vérifier la configuration

### CORS error
Vérifier que le backend accepte les requêtes du frontend:
```javascript
cors({
  origin: "http://localhost:5173",
  credentials: true
})
```

## Sécurité supplémentaire

### PKCE (Proof Key for Code Exchange)
Activé par défaut pour protéger contre les attaques:
```javascript
.init({ onLoad: "login-required", pkceMethod: "S256" })
```

### SameSite cookies
Keycloak utilise des cookies SameSite=Lax pour la sécurité CSRF

### HTTP Only cookies
Les tokens sont stockés de manière sécurisée par Keycloak

## Migration des données utilisateur

Les données créées par les utilisateurs sont liées à leur ID Keycloak (`sub`):
```javascript
// Dans le modèle Produits
userId: {
  type: String,  // Stocke keycloak.tokenParsed.sub
  required: true
}
```

## Testing avec cURL

```bash
# 1. Obtenir un token
curl -X POST http://localhost:8080/realms/bookstore-realm/protocol/openid-connect/token \
  -d "client_id=bookstore-frontend" \
  -d "username=user@example.com" \
  -d "password=password" \
  -d "grant_type=password"

# 2. Utiliser le token pour accéder à l'API
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/products
```

## Ressources

- [Documentation Keycloak](https://www.keycloak.org/docs/)
- [Keycloak.js](https://www.keycloak.org/docs/latest/securing_apps/#_javascript_adapter)
- [OpenID Connect](https://openid.net/connect/)
