
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBookByIdApi, likeBookApi } from "../api/booksApi";

function BookDetailPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [isLiking, setIsLiking] = useState(false);

  useEffect(() => {
    async function loadBook() {
      try {
        const data = await getBookByIdApi(id);
        setBook(data);
      } catch (err) {
        setError(err?.response?.data?.message || err?.message || "Erreur chargement du livre");
      } finally {
        setLoading(false);
      }
    }
    loadBook();
  }, [id]);

  const handleLike = async () => {
    if (isLiking || !book) return;

    try {
      setIsLiking(true);
      const result = await likeBookApi(book._id);
      setBook(prev => ({ ...prev, likes: result.data.likes }));
    } catch (error) {
      console.error("Erreur lors du like:", error);
      setError("Erreur lors de l'ajout du like");
    } finally {
      setIsLiking(false);
    }
  };

 

  if (loading) {
    return <div className="text-center py-8"><p className="text-gray-500">Chargement...</p></div>
  }

  if (error) {
    return <div className="max-w-7xl mx-auto px-4 py-8"><p className="text-red-600 font-semibold">{error}</p></div>
  }

  if (!book) {
    return <div className="max-w-7xl mx-auto px-4 py-8"><p className="text-gray-500">Livre non trouvé</p></div>
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to={`/products`} className="text-blue-600 hover:text-blue-800 font-semibold mb-4 inline-block">
        ← Retour
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-8 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <div className="text-6xl mb-4">📖</div>
              <p className="text-gray-500">Couverture du livre</p>
            </div>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{book.title}</h1>
            
            <div className="space-y-4 mb-6">
              <div className="border-b pb-4">
                <p className="text-gray-600 text-sm">Auteur</p>
                <p className="text-xl font-semibold text-gray-800">{book.author}</p>
              </div>

              <div className="border-b pb-4">
                <p className="text-gray-600 text-sm">Catégorie</p>
                <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-semibold">
                  {book.category?.name || "Non catégorisé"}
                </span>
              </div>

              <div className="border-b pb-4">
                <p className="text-gray-600 text-sm">Prix</p>
                <p className="text-3xl font-bold text-green-600">{book.price.toFixed(2)} €</p>
              </div>

              <div className="border-b pb-4">
                <p className="text-gray-600 text-sm">Likes</p>
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={handleLike}
                    disabled={isLiking}
                    className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white px-4 py-2 rounded-full font-semibold transition"
                  >
                    <span>👍</span>
                    <span>{isLiking ? "..." : "Like"}</span>
                  </button>
                  <span className="text-2xl font-bold text-gray-800">
                    {book.likes || 0} {book.likes === 1 ? "like" : "likes"}
                  </span>
                </div>
              </div>


              {book.published_at && (
                <div className="border-b pb-4">
                  <p className="text-gray-600 text-sm">Date de Publication</p>
                  <p className="text-gray-800">{new Date(book.published_at).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</p>
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-6 border-t">
              <Link to={`/products/edit/${book._id}`} className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg text-center transition">
                Modifier
              </Link>
              <Link to={`/products`} className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 rounded-lg text-center transition">
                Retour
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailPage