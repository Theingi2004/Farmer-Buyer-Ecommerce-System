import categoryReducer from "../feature/categories/categoriesSlice"
import productReducer from "../feature/categories/categoriesSlice"
import { configureStore } from "@reduxjs/toolkit";
const store=configureStore({
    reducer:{
        category:categoryReducer,
        product:productReducer
    }

})

export default store