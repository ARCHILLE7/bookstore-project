import axios from 'axios' ;
import { keycloak } from '../auth/keycloakProvider';

const http= axios.create(
    {
        baseURL:"http://localhost:3000",
        headers:{"Content-Type":"application/json"}
    }
)

// Intercepteur pour ajouter le token Keycloak à chaque requête
http.interceptors.request.use(
  (config) => {
    if (keycloak?.token) {
      config.headers.Authorization = `Bearer ${keycloak.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs d'authentification
http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('Token expiré ou invalide, reconnexion requise');
      // Rediriger vers la connexion
      if (keycloak?.login) {
        keycloak.login();
      }
    }
    return Promise.reject(error);
  }
);

export default http 