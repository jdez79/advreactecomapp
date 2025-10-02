import { createSlice } from "@reduxjs/toolkit";

const CART_KEY = "fs_cart_v1";

// helper: load from sessionStorage
const loadCart = () => {
  try {
    const raw = sessionStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn("Failed to load cart from sessionStorage", e);
    return [];
  }
};

// helper: save to sessionStorage
const saveCart = (cart) => {
  try {
    sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.warn("Failed to save cart to sessionStorage", e);
  }
};

const initialState = {
  items: loadCart(), // array of product objects with a `count` property
};

const findIndex = (items, id) => items.findIndex(i => i.id === id);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const idx = findIndex(state.items, product.id);
      if (idx >= 0) {
        state.items[idx].count += 1;
      } else {
        // store minimal product info + count
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          count: 1
        });
      }
      saveCart(state.items);
    },
    removeFromCart(state, action) {
      const id = action.payload;
      state.items = state.items.filter(i => i.id !== id);
      saveCart(state.items);
    },
    updateCount(state, action) {
      const { id, count } = action.payload;
      const idx = findIndex(state.items, id);
      if (idx >= 0) {
        state.items[idx].count = Math.max(0, count);
        if (state.items[idx].count === 0) {
          state.items.splice(idx, 1);
        }
      }
      saveCart(state.items);
    },
    clearCart(state) {
      state.items = [];
      saveCart(state.items);
    },
    // optional: replace cart (for example sync)
    setCart(state, action) {
      state.items = action.payload;
      saveCart(state.items);
    }
  }
});

export const { addToCart, removeFromCart, updateCount, clearCart, setCart } = cartSlice.actions;
export default cartSlice.reducer;

// selectors
export const selectCartItems = state => state.cart.items;
export const selectCartCount = state =>
  state.cart.items.reduce((sum, it) => sum + (it.count || 0), 0);
export const selectCartTotal = state =>
  state.cart.items.reduce((sum, it) => sum + (it.count * it.price), 0);
