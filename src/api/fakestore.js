import axios from "axios";

const BASE = "https://fakestoreapi.com";

export const fetchAllProducts = () =>
  axios.get(`${BASE}/products`).then(res => res.data);

export const fetchCategories = () =>
  axios.get(`${BASE}/products/categories`).then(res => res.data);

export const fetchProductsByCategory = (category) =>
  axios.get(`${BASE}/products/category/${encodeURIComponent(category)}`).then(res => res.data);
