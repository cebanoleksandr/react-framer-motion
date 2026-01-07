import { createSlice } from '@reduxjs/toolkit';

export interface IPizza {
  base: string;
  toppings: string[];
}

interface PizzaState {
  item: IPizza;
}

const initialState: PizzaState = {
  item: {
    base: '',
    toppings: [],
  },
};

const pizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {
    setBase: (state, action: { payload: string }) => {
      state.item.base = action.payload;
    },
    addTopping: (state, action: { payload: string }) => {
      state.item.toppings.push(action.payload);
    },
    removeTopping: (state, action: { payload: string }) => {
      state.item.toppings = state.item.toppings.filter(topping => topping !== action.payload);
    },
  },
});

export const { setBase, addTopping, removeTopping } = pizzaSlice.actions;
export default pizzaSlice.reducer;