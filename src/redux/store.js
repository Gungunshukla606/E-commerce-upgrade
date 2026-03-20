import { configureStore } from "@reduxjs/toolkit";
import filterReducer from "./filterSlice";
import themeReducer from "./themeSlice";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    filters: filterReducer,
    theme: themeReducer,
    cart: cartReducer,
  },
});
