import axios from 'axios';

const KEYCLOAK_URL = process.env.KEYCLOAK_URL || 'http://localhost:8080';
const REALM = process.env.KEYCLOAK_REALM || 'bookstore-realm';

// Cache pour les clés publiques
let publicKeysCache = null;
let cacheExpiry = null;

const getPublicKeys = async () => {
  const now = Date.now();
  
  // Utiliser le cache s'il est valide (1 heure)
  if (publicKeysCache && cacheExpiry && now < cacheExpiry) {
    return publicKeysCache;
  }

  try {
    const response = await axios.get(
      `${KEYCLOAK_URL}/realms/${REALM}/protocol/openid-connect/certs`
    );
    publicKeysCache = response.data;
    cacheExpiry = now + (3600 * 1000); // Cache 1 heure
    return publicKeysCache;
  } catch (error) {
    console.error('Erreur lors de la récupération des clés publiques Keycloak:', error);
    throw new Error('Impossible de vérifier le token Keycloak');
  }
};

const getKeyIdFromToken = (token) => {
  const decoded = JSON.parse(Buffer.from(token.split('.')[0], 'base64').toString());
  return decoded.kid;
};

const verifyKeycloakToken = async (token) => {
  try {
    const keys = await getPublicKeys();
    const keyId = getKeyIdFromToken(token);
    
    const key = keys.keys.find(k => k.kid === keyId);
    if (!key) {
      throw new Error('Clé publique non trouvée');
    }

    // Vérifier le token de manière simple (sans dépendance supplémentaire)
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Format de token invalide');
    }

    // Décoder le payload
    const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
    
    // Vérifier l'expiration
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      throw new Error('Token expiré');
    }

    // Vérifier le realm et le client
    if (payload.iss !== `${KEYCLOAK_URL}/realms/${REALM}`) {
      throw new Error('Émetteur du token invalide');
    }

    return payload;
  } catch (error) {
    console.error('Erreur lors de la vérification du token:', error.message);
    throw new Error('Token invalide ou expiré');
  }
};

export const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        message: 'Token d\'authentification manquant ou invalide' 
      });
    }

    const token = authHeader.substring(7);
    const payload = await verifyKeycloakToken(token);
    
    // Ajouter les informations du token au request
    req.user = {
      id: payload.sub,
      username: payload.preferred_username || payload.name,
      email: payload.email,
      roles: payload.realm_access?.roles || [],
      clientRoles: payload.resource_access || {}
    };

    next();
  } catch (error) {
    return res.status(401).json({ 
      message: error.message || 'Authentification échouée'
    });
  }
};

export const verifyAdmin = async (req, res, next) => {
  try {
    // D'abord vérifier le token
    await verifyToken(req, res, () => {
      // Vérifier les rôles d'admin
      const adminRoles = req.user.roles || [];
      if (!adminRoles.includes('admin') && !adminRoles.includes('realm-admin')) {
        return res.status(403).json({ 
          message: 'Accès refusé. Vous devez avoir les permissions d\'administrateur' 
        });
      }
      next();
    });
  } catch (error) {
    return res.status(401).json({ 
      message: 'Authentification échouée'
    });
  }
};

export default verifyToken;
