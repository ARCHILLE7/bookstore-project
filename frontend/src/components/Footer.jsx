 
function Footer(){
    return(
        <footer className="bg-gray-900 text-white py-6 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-center">
                    <p className="text-center sm:text-left">©{new Date().getFullYear()} Book Store - Développé par @Vladimir_ARCHILLE -Tous droits réservés. </p>
                    <p className="text-gray-400 text-sm mt-2 sm:mt-0">Trouvez vos livres préférés en quelques clics</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer 