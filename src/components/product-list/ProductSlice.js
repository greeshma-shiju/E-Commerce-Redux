

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    
     return response.json();
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    productList: [],
    inProgress: false,
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    
    builder.addCase(fetchProducts.pending,(state, action) =>
    {
      state.inProgress= true;
      state.productList=[];
    })
      builder.addCase(fetchProducts.fulfilled, (state, action) => {
        state.inProgress = false;
        state.productList = action.payload;
      })
      builder.addCase(fetchProducts.rejected, (state, action) => {
        state.inProgress= false;
        state.error = action.error.message;
      });
  },
});

export default productSlice.reducer;
