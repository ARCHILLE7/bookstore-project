import http from "./axiosClient";

export async function getCategoriesApi() {
  const { data } = await http.get("/api/categories");
  return data;
}

