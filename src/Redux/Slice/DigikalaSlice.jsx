import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: [],
  user: null,
  basket: [],
};

export const DigikalaSlice = createSlice({
  name: "Digikala",
  initialState,
  reducers: {
    setValue: (state, action) => {
      state.value = action.payload;
    },
    addBasket: (state, action) => {
      console.log("Payload id:", action.payload.id);
      const exists = state.basket.find((item) => item.id === action.payload.id);
      console.log("exists", exists);
      if (!exists) {
        state.basket = [...state.basket, action.payload];
        alert("به سبد خرید اضافه شد");
      } else {
        alert("محضول در سبد خرید وجود دارد");
      }
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    removeFromBasket: (state, action) => {
      state.basket = state.basket.filter((item) => item.id !== action.payload);
    },
  },
});

export const { setValue, setUser, addBasket, removeFromBasket } =
  DigikalaSlice.actions;
export default DigikalaSlice.reducer;
