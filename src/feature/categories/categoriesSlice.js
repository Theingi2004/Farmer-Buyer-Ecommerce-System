import { createAsyncThunk , createSlice} from "@reduxjs/toolkit";
import axios from "axios";
export const fetchCategories=createAsyncThunk("category",async()=>{
    let response = await axios.get("https://localhost:8080/api/categories")
    return response.data
})
const categoriesSlice = createSlice({
    name:"category",
    initialState:{
        catgories:[],
        status:"idle"
    },
    reducers:{

    },
    extraReducers:(builder)=>{
        builder
        .addCase(fetchCategories.pending,(state)=>{
            state.status="loading"
        })
        .addCase(fetchCategories.fulfilled,(state,action)=>{
            state.status="success"
            state.catgories=action.payload
        })
        .addCase(fetchCategories.rejected,(state)=>{
            state.status="rejected"
        })
    }
})
export const selectStatus=(state)=>state.category.status
export const selectAllCategories=(state)=>state.category.catgories
export default categoriesSlice.reducer