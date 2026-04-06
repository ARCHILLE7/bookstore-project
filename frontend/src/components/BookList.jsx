import { deleteBookApi, getBooksApi } from "../api/booksApi"
import BookCard from "./BookCard"
import { useEffect, useState } from "react"

function BookList({categoryId}){
   const [books,setBooks] = useState([])
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState("")
  
  async function fetchBooks() {
    try {
      setLoading(true)
      const data = await getBooksApi(categoryId)
      setBooks(data)
      setError("")
    } catch (err) {
      setError("Erreur lors du chargement des livres")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    try {
      await deleteBookApi(id)
      await fetchBooks()
    } catch (err) {
      setError("Erreur lors de la suppression")
      console.error(err)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [categoryId])

  if (loading) {
    return <div className="text-center py-8"><p className="text-gray-500">Chargement des livres...</p></div>
  }

  if (error) {
    return <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>
  }

  if (books.length === 0) {
    return <div className="text-center py-8"><p className="text-gray-500">Aucun livre trouvé.</p></div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((b) => (
          <BookCard
            key={b?._id ?? b?.id ?? JSON.stringify(b)}
            book={b}
            onDelete={handleDelete}
          />
        ))}
    </div>
)
}

export default BookList