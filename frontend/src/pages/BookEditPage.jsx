
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getCategoriesApi } from "../api/categoriesApi";
import { getBookByIdApi, updateBookApi } from "../api/booksApi";
import BookForm from "../components/BookForm";
import Alert from "../components/Alert";

function BookEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [cats, b] = await Promise.all([getCategoriesApi(), getBookByIdApi(id)]);
        setCategories(cats);
        setBook(b);
      } catch (err) {
        setError(err?.response?.data?.message || err?.message || "Erreur chargement");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  function handleCancel() {
    navigate("/products");
  }

  async function handleSave(payload) {
    try {
      await updateBookApi(id, payload);
      setSuccess("Livre modifié avec succès!");
      setError("");
      setTimeout(() => {
        navigate("/products");
      }, 1000);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Erreur lors de la modification");
      setSuccess("");
    }
  }

  if (loading) return <div className="text-center py-8"><p className="text-gray-500">Chargement...</p></div>;
  if (error && !book) return <div className="max-w-7xl mx-auto px-4 py-8"><Alert type="error" message={error} /></div>;
  if (!book) return <div className="max-w-7xl mx-auto px-4 py-8"><p className="text-gray-500">Produit introuvable</p></div>;

  const publishedInput = book.published_at
    ? new Date(book.published_at).toISOString().slice(0, 10)
    : "";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <br></br>
      <Link to="/products" className="text-blue-600 hover:text-blue-800 font-semibold mb-4 inline-block">
        ← Retour à la liste
      </Link>

    <br></br>
      <h1 className="text-3xl font-bold text-gray-800 my-6">Modifier le livre</h1>
      
      {error && <Alert type="error" message={error} onClose={() => setError("")} />}
      {success && <Alert type="success" message={success} />}
      <br></br>
      <div className="mt-6">
        <br></br>
        <BookForm
          categories={categories}
          initialValues={{
            title: book.title,
            author: book.author,
            price: book.price,
            published_at: publishedInput,
            categoryId: book.category?._id || book.category,
          }}
          onSave={handleSave}
          onCancel={handleCancel}
          
          submitLabel="Enregistrer les modifications"
        />
      </div>
    </div>
  );
}

export default BookEditPage;