
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../components/product-list/CartSlice';
import productReducer from '../components/product-list/ProductSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
  },
});