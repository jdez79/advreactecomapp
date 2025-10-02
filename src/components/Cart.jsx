import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCartItems, selectCartCount, selectCartTotal, removeFromCart, updateCount, clearCart } from "../features/cart/cartSlice";
import { handleImageError, placeholder } from "../utils/imageFallback";

export default function Cart({ onBack }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalCount = useSelector(selectCartCount);
  const totalPrice = useSelector(selectCartTotal);

  const onCheckout = () => {
    // Simulate checkout: clear redux state and sessionStorage (clearCart does both)
    dispatch(clearCart());
    // visual feedback
    alert("Checkout complete — your cart has been cleared.");
    if (onBack) onBack();
  };

  return (
    <div>
      <button onClick={onBack} style={{ marginBottom: 12 }}>← Back</button>

      <h2>Shopping Cart</h2>
      {items.length === 0 ? (
        <div>Your cart is empty</div>
      ) : (
        <>
          <div style={{ display: "grid", gap: 12 }}>
            {items.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "center", border: "1px solid #eee", padding: 8, borderRadius: 6 }}>
                <img
                  src={item.image || placeholder}
                  alt={item.title}
                  width={80}
                  height={80}
                  style={{ objectFit: "contain" }}
                  onError={handleImageError}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{item.title}</div>
                  <div>${item.price.toFixed(2)}</div>
                </div>
                <div>
                  <label>
                    Qty:
                    <input
                      type="number"
                      min="1"
                      value={item.count}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        dispatch(updateCount({ id: item.id, count: val }));
                      }}
                      style={{ width: 60, marginLeft: 8 }}
                    />
                  </label>
                </div>
                <div>
                  <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <div>Total items: {totalCount}</div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>Total: ${totalPrice.toFixed(2)}</div>
            <div style={{ marginTop: 12 }}>
              <button onClick={onCheckout}>Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
