
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/keycloakProvider";

function HomePage(){
    const navigate = useNavigate();
    const { authenticated, keycloak } = useAuth();

    useEffect(() => {
        if (authenticated) {
            navigate("/products", { replace: true });
        }
    }, [authenticated, navigate]);

    const handleLogin = () => {
        keycloak.login({ redirectUri: `${globalThis.location.origin}/accueil` });
    };

    return(
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center" style={{  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                
                <h1 className="text-5xl font-bold text-gray-800 mb-6">Bienvenue à Book Store</h1>
                <br></br>
                
                {!authenticated && (
                    <>
                        <p className="text-xl text-gray-600 mb-4">Connectez-vous pour accéder à notre collection de livres</p>
                        <p className="text-gray-500 mb-8">Vous n'avez pas de compte ? Créez-en un pour commencer votre aventure littéraire</p>
                        <br></br>
                        <button 
                            onClick={handleLogin}
                            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded transition text-lg"
                        >
                            Se Connecter ou Créer un Compte
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export default HomePage