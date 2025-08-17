import { createSlice } from "@reduxjs/toolkit";

const savedUser = JSON.parse(localStorage.getItem("user"));

const initialState = {
    user: savedUser || null ,
}

export const formSlice = createSlice({
    name:"user",
    initialState,
    reducers:{
        login:(state,action)=>{

            state.user = action.payload

        },

        loginout:(state,action)=>{

            state.user = null

        }
    }

})


const {reducer,actions} = formSlice;

export default reducer;

const {login,loginout} = actions;

export {login,loginout};

