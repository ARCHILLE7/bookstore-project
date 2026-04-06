import BookList from "../components/BookList";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getCategoriesApi } from "../api/categoriesApi";

function BooksPage(){
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");

    useEffect(() => {
        async function loadCategories() {
            try {
                const data = await getCategoriesApi();
                setCategories(data);
            } catch (err) {
                console.error("Erreur chargement catégories", err);
            }
        }
        loadCategories();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-6">
                <br></br>
                <h1 className="text-3xl font-bold text-gray-800">Nos Livres</h1>
                <Link to="/products/new" className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition">
                    + Ajouter un Livre
                </Link>
            </div>

            <div className="mb-6">
                <br></br>
                <div className="flex items-center gap-4">
                    
                    <label className="text-gray-700 font-semibold">Filtrer par catégorie:</label>
                    <select 
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    >
                        <option value="">-- Toutes les catégories --</option>
                        {categories.map((c) => (
                            <option key={c._id} value={c._id}>
                                {c.name}
                            </option>
                        ))}
                    </select>
                </div>
                <br></br>
            </div>

            <BookList categoryId={selectedCategory} />
        </div>
    )
}
export default BooksPage