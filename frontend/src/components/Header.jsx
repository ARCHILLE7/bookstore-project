import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/keycloakProvider";

function Header(){
    const { authenticated, keycloak } = useAuth();
    const username = keycloak.tokenParsed?.preferred_username || keycloak.tokenParsed?.name || "Utilisateur";

    const handleLogin = () => {
        keycloak.login({ redirectUri: `${window.location.origin}/products` });
    };

    return(
    <header className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-5">
                <div className="flex items-center space-x-3">
                    <div className="text-3xl font-bold">📚</div>
                    <strong className="text-2xl font-bold">Book Store</strong>
                </div>
                <nav className="flex items-center space-x-8">
                    <NavLink to={"/accueil"} className={({isActive}) => `text-base font-semibold hover:text-blue-200 transition duration-200 ${isActive ? 'border-b-3 border-white pb-1' : ''}`}>
                         <button>Accueil</button>
                    </NavLink>
                    {authenticated && (
                        <>
                            <NavLink to={"/products"} className={({isActive}) => `text-base font-semibold hover:text-blue-200 transition duration-200 ${isActive ? 'border-b-3 border-white pb-1' : ''}`}>
                                <button>Livres</button>
                            </NavLink>
                            <NavLink to={"/about"} className={({isActive}) => `text-base font-semibold hover:text-blue-200 transition duration-200 ${isActive ? 'border-b-3 border-white pb-1' : ''}`}>
                                <button>À propos</button>
                            </NavLink>
                        </>
                    )}
                    {authenticated ? (
                        <div className="flex items-center space-x-4">
                            <span className="text-sm bg-blue-700 px-3 py-1 rounded-full">
                                👤 {username}
                            </span>
                            <button onClick={()=>keycloak.logout({redirectUri: window.location.origin})} className="bg-white text-blue-600 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition">
                                Déconnexion
                            </button>
                        </div>
                    ) : (
                        <button onClick={handleLogin} className="bg-white text-blue-600 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition">
                            Connexion
                        </button>
                    )}
                </nav>
            </div>
        </div>
    </header>)
};

export default Header