
import { Link } from "react-router-dom"
import { useState } from "react"
import { likeBookApi } from "../api/booksApi"

function BookCard({ book, onDelete }) {
    const [likes, setLikes] = useState(book.likes || 0)
    const [isLiking, setIsLiking] = useState(false)

    const handleLike = async () => {
        if (isLiking) return
        
        try {
            setIsLiking(true)
            const result = await likeBookApi(book._id)
            setLikes(result.data.likes)
        } catch (error) {
            console.error("Erreur lors du like:", error)
        } finally {
            setIsLiking(false)
        }
    }

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-gray-800 truncate flex-1">
                        {book.title}
                    </h3>
                    <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold">
                        {book.category?.name || "Non catégorisé"}
                    </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-2">
                    <span className="font-semibold text-gray-700">Auteur:</span> {book.author}
                </p>
                
                <p className="text-gray-600 text-sm mb-4">
                    <span className="font-semibold text-gray-700">Prix:</span> 
                    <span className="text-green-600 font-bold ml-1">{book.price.toFixed(2)} €</span>
                </p>

                {book.published_at && (
                    <p className="text-gray-500 text-xs mb-4">
                        Publié le: {new Date(book.published_at).toLocaleDateString('fr-FR')}
                    </p>
                )}
                 <br></br>
                <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                        <button 
                            onClick={handleLike}
                            disabled={isLiking}
                            className="flex items-center space-x-1 bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white px-3 py-1 rounded-full text-sm font-semibold transition"
                        >
                            
                            <span>❤️</span>
                            <span>{isLiking ? "..." : "Like"}</span>
                        </button>
                        <span className="text-gray-600 text-sm">
                            {likes} {likes === 1 ? "like" : "likes"}
                        </span>
                    </div>
                </div>
                <br></br>       
                <div className="flex gap-2 pt-4 border-t border-gray-200">
                    <Link to={`/products/detail/${book._id}`} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded-lg text-center font-semibold transition">
                        Détails
                    </Link>
                    <Link to={`/products/edit/${book._id}`} className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-3 rounded-lg text-center font-semibold transition">
                        Modifier
                    </Link>
                    <button onClick={() => onDelete?.(book._id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded-lg font-semibold transition">
                        Supprimer
                    </button>
                </div>
            </div>
        </div>
    )

}

export default BookCard 