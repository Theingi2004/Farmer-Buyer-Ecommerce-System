import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
export const fetchAllProducts=createAsyncThunk("product/fetchAllProducts",async()=>{
    let response=await axios.get("https://localhost:8080/api/products")
    console.log(response)
    return response.data
})
const productSlice=createSlice({
    name:"product",
    initialState:{
        products:[],
        status:"idle"
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchAllProducts.pending,(state)=>{
                state.status="loading"
            })
            .addCase(fetchAllProducts.fulfilled,(state,action)=>{
                state.status="success"
                state.products=action.payload
            })
            .addCase(fetchAllProducts.rejected,(state)=>{
                state.status="rejected"
            })
    }
});

export const selectAllProducts=(state)=>state.product.products
export const selectProductSatus=(state)=>state.product.status
export default productSlice.reducer