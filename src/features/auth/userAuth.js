import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstence from "../../api/axiosInstence";

export const userlogin=createAsyncThunk('/userAuth/userlogin',async (u,{rejectWithValue})=>{
    try {
        let res=await axiosInstence.get('/user');       
        let user=res.data.find((val)=>{
            return val.email===u.email && val.password===u.password
        });
        console.log(user);        
        if(!user){
            return Error('Incorrect Credentials!');
        }
        return user;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

const userAuth=createSlice({
    name:'userAuth',
    initialState:{
        user:null,
        isAuth:false
    },
    reducers:{
        logout(state){
            state.user=null;
            state.isAuth=false;
        }
    },
    extraReducers:function(builder){
        builder.addCase(userlogin.fulfilled,(state,action)=>{
            state.user=action.payload;
            state.isAuth=true;
        });
    }
});

export default userAuth.reducer;