import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from '../features/employee/empSlice.js'
import taskReducer from '../features/task/taskSlice.js';
import authRecuder from '../features/auth/userAuth.js'

const store = configureStore({
    reducer:{
        employee:employeeReducer,
        task:taskReducer,
        auth:authRecuder
    }
});

export default store;