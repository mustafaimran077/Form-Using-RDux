import { configureStore } from "@reduxjs/toolkit";
import  formSlice  from "./Slices/formSlices";


export const store = configureStore({
  reducer: {
    user: formSlice,   
  },
});

export default store 