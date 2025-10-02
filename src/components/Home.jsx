import React from "react";
import { useQuery } from "react-query";
import { fetchAllProducts, fetchCategories, fetchProductsByCategory } from "../api/fakestore";
import ProductCard from "./ProductCard";

export default function Home() {
  const [category, setCategory] = React.useState("");

  const { data: categories = [] } = useQuery(
    "categories",
    fetchCategories
  );

  const productsQueryKey = category ? ["products", category] : ["products", "all"];
  const { data: products = [], isLoading: productsLoading } = useQuery(
    productsQueryKey,
    () => (category ? fetchProductsByCategory(category) : fetchAllProducts()),
    {
      // staleTime: 1000 * 60, // optional
      keepPreviousData: true
    }
  );

  return (
    <div>
      <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 12 }}>
        <label>
          Category:
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ marginLeft: 8 }}
          >
            <option value="">All</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </label>
        <button onClick={() => setCategory("")}>Reset</button>
      </div>

      {productsLoading ? (
        <div>Loading products...</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px,1fr))", gap: 16 }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
