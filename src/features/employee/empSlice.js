import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";
import axiosInstence from "../../api/axiosInstence";

export const createUser=createAsyncThunk('employee/createUser',async(user,{rejectWithValue})=>{
    try {
        user.role='Employee';
        let res= await axiosInstence.post('/user',{...user,id:nanoid()});
        return res.data;
    } catch (error) {
        rejectWithValue(error.response.data);
    }
});

export const getAllUser=createAsyncThunk('/employee/getAllUser',async(_,{rejectWithValue})=>{
    try {
        let res=await axiosInstence.get('/user');
        return res.data;
    } catch (error) {
        rejectWithValue(error.response.data);
    }
});

export const deactiveEmployee=createAsyncThunk('employee/deactiveEmployee',async(emp,{rejectWithValue})=>{
    try {
        let res=await axiosInstence.delete('/user/'+emp.id,emp);
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const updateEmployee=createAsyncThunk('employee/updateEmployee',async(emp,{rejectWithValue})=>{
    try {
        let res=await axiosInstence.patch('/user/'+emp.id,emp);
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

const empSlice=createSlice({
    name:'employee',
    initialState:{
        employees:[],
        empwa:[],
        editdata:{}
    },
    reducers:{
        setEditEmp(state,action){
            state.editdata=action.payload;
        }
    },
    extraReducers:function(builder){
        builder.addCase(createUser.fulfilled,(state,action)=>{
            state.employees.push(action.payload);
        });
        builder.addCase(getAllUser.fulfilled,(state,action)=>{
            state.empwa=action.payload.filter(val => val.role!="Admin");
        });
        builder.addCase(deactiveEmployee.fulfilled,(state,action)=>{
            state.employees=state.employees.map((val,i)=>{
                if(val.id==action.payload.id) return action.payload;
                return val;
            });
        });
        builder.addCase(updateEmployee.fulfilled,(state,action)=>{
            state.employees=state.employees.map((val,i)=>{
                if(val.id==action.payload.id) return action.payload;
                return val;
            });
        });
    }
});

export const {createEmp,setEditEmp,updateEmp}=empSlice.actions;
export default empSlice.reducer;