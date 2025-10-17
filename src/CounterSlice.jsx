import { createSlice } from "@reduxjs/toolkit";

const CounterSlice=createSlice({
    name:'counter',
    initialState:0,
    reducers:{
        increment:(state,action)=>{
            return state+=1;
        },
        decrement:(state,action)=>{
            return state-=1;
        },
        reset:(state,action)=>{
            return state=0;
        }
    }
})
export const {increment,decrement,reset}=CounterSlice.actions;
export default CounterSlice.reducer;