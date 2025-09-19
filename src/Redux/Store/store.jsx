import { configureStore } from "@reduxjs/toolkit";
import DigikalaReducer from "../Slice/DigikalaSlice.jsx";

export const store = configureStore({
  reducer: {
    Digikala: DigikalaReducer,
  },
});
