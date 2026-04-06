import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="text-6xl font-bold text-gray-800 mb-4">404</div>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Page Non Trouvée</h1>
      <p className="text-gray-600 text-lg mb-8">
        Désolé, la page que vous recherchez n'existe pas ou a été supprimée.
      </p>
      <Link 
        to="/" 
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition"
      >
        Retour à l'Accueil
      </Link>
    </div>
  );
}

export default NotFoundPage;
