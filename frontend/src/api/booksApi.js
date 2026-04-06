

import http from "./axiosClient";

export async function getBooksApi(categoryId) {
  const params = new URLSearchParams();
  if (categoryId) params.set("categoryId", categoryId);

  const url = params.toString() ? `/api/products?${params.toString()}` : "/api/products";
  const { data } = await http.get(url);
  return data;
}

export async function getBookByIdApi(id) {
  const { data } = await http.get(`/api/products/${id}`);
  return data;
}

export async function deleteBookApi(id) {
    const {data} = await http.delete(`/api/products/${id}`)
    return data 
  }


export async function addBookApi(book) {
    return await http.post(`/api/products`,book)
    
  }

export async function updateBookApi(id, book) {
  const { data } = await http.put(`/api/products/${id}`, book);
  return data;
}

export async function likeBookApi(id) {
  const { data } = await http.post(`/api/products/${id}/like`);
  return data;
}


