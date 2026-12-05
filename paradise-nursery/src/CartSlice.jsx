import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    // Adds a plant to the cart, or increases its quantity if already present.
    addItem(state, action) {
      const product = action.payload;
      const existing = state.items.find(item => item.id === product.id);
      if (existing) existing.quantity += 1;
      else state.items.push({ ...product, quantity: 1 });
    },

    // Removes a plant completely from the cart.
    removeItem(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload);
    },

    // Updates a plant quantity using a positive or negative delta.
    updateQuantity(state, action) {
      const { id, delta } = action.payload;
      const item = state.items.find(product => product.id === id);
      if (!item) return;
      item.quantity = Math.max(1, item.quantity + delta);
    },

    clearCart(state) {
      state.items = [];
    }
  }
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

// Action aliases used by the product-list and cart components.
export const addToCart = addItem;
export const removeFromCart = removeItem;
export const increaseQuantity = id => updateQuantity({ id, delta: 1 });
export const decreaseQuantity = id => updateQuantity({ id, delta: -1 });

export const selectCartItems = state => state.cart.items;
export const selectCartCount = state =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = state =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export default cartSlice.reducer;
