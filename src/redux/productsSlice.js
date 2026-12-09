import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// API call using Thunk
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await fetch(
      "https://fakestoreapi.com/products"
    );

    const data = await response.json();

    return data;
  }
);

// Create Slice
const productSlice = createSlice({
  name: "products",

  initialState: {
    products: [],
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // API Loading
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })

      // API Success
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      // API Error
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Something went wrong";
      });
  }
});

export default productSlice.reducer;