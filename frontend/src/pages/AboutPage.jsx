
function AboutPage(){
    return(
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <br></br>
            <h1 className="text-4xl font-bold text-gray-800 mb-6">À Propos de Book Store</h1>
            <br></br>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Notre Histoire</h2>
                    <p className="text-gray-600 leading-relaxed">
                        Book Store est née d'une passion pour les livres et d'une vision: rendre la lecture accessible à tous. 
                        Depuis sa création, nous nous engageons à offrir les meilleures sélections de livres à notre environnement.
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Notre Mission</h2>
                    <p className="text-gray-600 leading-relaxed">
                        Nous croyons que chacun devrait avoir accès à de bons livres. Notre mission est de fournir une plateforme 
                        conviviale où les lecteurs peuvent découvrir et lire leurs livres préférés facilement.
                    </p>
                </div>
            </div>
        <br></br>
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg shadow-md p-8 mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Pourquoi Nous Choisir ?</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <li className="flex items-center">
                        <span className="text-green-500 mr-3 text-xl">✓</span>
                        <span className="text-gray-700">Large collection de livres</span>
                    </li>
                    <li className="flex items-center">
                        <span className="text-green-500 mr-3 text-xl">✓</span>
                        <span className="text-gray-700">Prix compétitifs</span>
                    </li>
                    <li className="flex items-center">
                        <span className="text-green-500 mr-3 text-xl">✓</span>
                        <span className="text-gray-700">Livraison rapide</span>
                    </li>
                    <li className="flex items-center">
                        <span className="text-green-500 mr-3 text-xl">✓</span>
                        <span className="text-gray-700">Service client fiable</span>
                    </li>
                    <li className="flex items-center">
                        <span className="text-green-500 mr-3 text-xl">✓</span>
                        <span className="text-gray-700">Paiement sécurisé</span>
                    </li>
                    <li className="flex items-center">
                        <span className="text-green-500 mr-3 text-xl">✓</span>
                        <span className="text-gray-700">Satisfaction garantie</span>
                    </li>
                </ul>
            </div>
        <br></br>
            <div className="text-center mt-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Contactez-Nous</h2>
                <p className="text-gray-600 mb-2">Email: <a href="mailto:info@bookstore.com" className="text-blue-600 hover:underline">info@bookstore.com</a></p>
                <p className="text-gray-600">Téléphone: <a href="tel:+212612345678" className="text-blue-600 hover:underline">+212 6 12 34 56 78</a></p>
                <p className="text-gray-600">Instagram: <a href="https://www.instagram.com/bookstore/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">@bookstore.ma</a></p>
                <p className="text-gray-600">Adresse: 123 Rue des Livres, Casablanca, Maroc</p>
            </div>
        </div>
    )
}

export default AboutPage