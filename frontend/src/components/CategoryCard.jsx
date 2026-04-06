function CategoryCard({ category, selected, onClick }) {
  return (
    <button
      onClick={() => onClick(category._id)}
      className={`px-4 py-2 rounded-full font-semibold transition ${
        selected
          ? "bg-blue-600 text-white"
          : "bg-gray-200 text-gray-800 hover:bg-gray-300"
      }`}
    >
      {category.name}
    </button>
  );
}

export default CategoryCard;
