import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import todoReducer from "./todoSlice"
import productReducer from "./productsSlice"

export const store = configureStore({
    
    reducer: {
        counter: counterReducer,
        todos: todoReducer,
        products: productReducer,
    },
});

