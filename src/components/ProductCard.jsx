import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { handleImageError, placeholder } from "../utils/imageFallback";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const onAdd = () => dispatch(addToCart(product));

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
      <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img
          src={product.image || placeholder}
          alt={product.title}
          style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
          onError={handleImageError}
        />
      </div>
      <h3 style={{ fontSize: 16 }}>{product.title}</h3>
      <p style={{ margin: "6px 0" }}>{product.category}</p>
      <p style={{ fontWeight: 700 }}>${product.price.toFixed(2)}</p>
      <p style={{ fontSize: 12, color: "#555", height: 40, overflow: "hidden" }}>
        {product.description}
      </p>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <button onClick={onAdd}>Add to cart</button>
        <div style={{ fontSize: 12, alignSelf: "center" }}>
          ⭐ {product.rating?.rate ?? "N/A"} ({product.rating?.count ?? 0})
        </div>
      </div>
    </div>
  );
}
