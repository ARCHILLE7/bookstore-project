import { useEffect, useState } from "react";
import { getCategoriesApi } from "../api/categoriesApi";

function CategoryList() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await getCategoriesApi();
      setCategories(data);
    })();
  }, []);

  return (
    <div>
      {categories.map((c) => (
        <p key={c._id}>{c.name}</p>
      ))}
    </div>
  );
}

export default CategoryList;