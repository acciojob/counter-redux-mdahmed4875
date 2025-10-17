import { configureStore } from "@reduxjs/toolkit";
import counterreducer from "./CounterSlice";
export const store=configureStore({
   reducer:{
    counter:counterreducer
   }
    
})