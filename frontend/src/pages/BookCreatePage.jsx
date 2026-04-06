import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { addBookApi } from "../api/booksApi";
import { getCategoriesApi } from "../api/categoriesApi";
import BookForm from "../components/BookForm";
import Alert from "../components/Alert";

function BookCreatePage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await getCategoriesApi();
        setCategories(data);
      } catch (err) {
        setError(err?.response?.data?.message || err?.message || "Erreur chargement des catégories");
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  async function handleSave(payload) {
    try {
      await addBookApi(payload);
      setSuccess("Livre créé avec succès!");
      setError("");
      setTimeout(() => {
        navigate("/products");
      }, 1000);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Erreur lors de la création du livre");
      setSuccess("");
    }
  }

  function handleCancel() {
    navigate("/products");
  }

  if (loading) return <div className="text-center py-8"><p className="text-gray-500">Chargement des catégories...</p></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/products" className="text-blue-600 hover:text-blue-800 font-semibold mb-4 inline-block">
        ← Retour à la liste
      </Link>

      <h1 className="text-3xl font-bold text-gray-800 my-6">Créer un nouveau livre</h1>
      
      {error && <Alert type="error" message={error} onClose={() => setError("")} />}
      {success && <Alert type="success" message={success} />}
      
      <div className="mt-6">
        <BookForm
          categories={categories}
          initialValues={{
            title: "",
            author: "",
            price: "",
            published_at: "",
            categoryId: "",
          }}
          onSave={handleSave}
          onCancel={handleCancel}
          submitLabel="Créer le livre"
        />
      </div>
    </div>
  );
}

export default BookCreatePage;

