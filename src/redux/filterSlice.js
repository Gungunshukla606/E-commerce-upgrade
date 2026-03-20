import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filters",
  initialState: { category: "All", maxPrice: 100000 },
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setPriceRange: (state, action) => {
      state.maxPrice = action.payload;
    },
  },
});

export const { setCategory, setPriceRange } = filterSlice.actions;
export default filterSlice.reducer;
