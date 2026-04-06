import { useEffect, useState } from "react";

function BookForm({
  categories = [],
  initialValues,
  onSave,
  onCancel,
  submitLabel = "Enregistrer",
}) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [published_at, setPublished_at] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setTitle(initialValues?.title ?? "");
    setAuthor(initialValues?.author ?? "");
    setPrice(initialValues?.price ?? "");
    setPublished_at(initialValues?.published_at ?? "");
    setCategoryId(initialValues?.categoryId ?? "");
  }, [initialValues]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim()) return setError("Le titre est obligatoire.");
    if (!author.trim()) return setError("L'auteur est obligatoire.");
    if (!price || Number.isNaN(Number(price))) return setError("Le prix doit être un nombre.");
    if (!categoryId) return setError("Veuillez sélectionner une catégorie.");

    setSubmitting(true);
    try {
      const payload = {
        title: title.trim(),
        author: author.trim(),
        price: Number(price),
        published_at: published_at ? published_at : undefined,
        category: categoryId,
      };
      await onSave(payload);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Erreur lors de l'enregistrement.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
      {error && <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>}

      <div className="mb-4">
        <label htmlFor="title" className="block text-gray-700 font-semibold mb-2">Titre:</label>
        <input 
          type="text" 
          id="title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-50"
          placeholder="Entrez le titre du livre"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="author" className="block text-gray-700 font-semibold mb-2">Auteur:</label>
        <input 
          type="text" 
          id="author" 
          value={author} 
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-50"
          placeholder="Entrez le nom de l'auteur"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="price" className="block text-gray-700 font-semibold mb-2">Prix (€):</label>
        <input 
          type="number" 
          id="price" 
          step="0.01"
          value={price} 
          onChange={(e) => setPrice(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-50"
          placeholder="Ex: 15.99"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="published_at" className="block text-gray-700 font-semibold mb-2">Date de Publication:</label>
        <input
          type="date"
          id="published_at"
          value={published_at}
          onChange={(e) => setPublished_at(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-50"
        />
      </div>

      <div className="mb-6">
        <label htmlFor="category" className="block text-gray-700 font-semibold mb-2">Catégorie:</label>
        <select 
          id="category" 
          value={categoryId} 
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-50"
        >
          <option value="">-- Choisir une catégorie --</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3 pt-4 border-t border-gray-200">
        <button 
          type="submit" 
          disabled={submitting}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition disabled:bg-gray-400"
        >
          {submitting ? "Enregistrement..." : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition disabled:bg-gray-400"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}

export default BookForm;