import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";
import axiosInstence from "../../api/axiosInstence";

export const createTask=createAsyncThunk('tasks/createTask',async(task,{rejectWithValue})=>{
    try {
        let res= await axiosInstence.post('/task',task);
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});
export const getAllTask=createAsyncThunk('task/getAllTask',async(_,{rejectWithValue})=>{
    try {
        let res= await axiosInstence.get('/task');
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});
export const deleteTask=createAsyncThunk('tasks/deleteTask',async (id,{rejectWithValue})=>{
    try {
        let res=await axiosInstence.delete('/task/'+id);
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

const taskSlice=createSlice({
    name:"tasks",
    initialState:{
        taskData:[],
        isLogin:false,
        loading:false,
        error:null
    },
    reducers:{

    },
    extraReducers:(builder)=>{
        builder.addCase(createTask.pending,(state,action)=>{
            state.loading=true;
        });
        builder.addCase(createTask.fulfilled,(state,action)=>{
            state.taskData.push(action.payload);
            state.loading=false;
        });
        builder.addCase(getAllTask.fulfilled,(state,action)=>{
            state.taskData=action.payload;
        });
        builder.addCase(deleteTask.fulfilled,(state,action)=>{
            state.task=state.task.filter(val=>val.id!=action.payload.id);
        });
    }
});

export default taskSlice.reducer;