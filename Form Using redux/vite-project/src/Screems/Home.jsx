import React, { use } from "react";
import { useSelector, useDispatch } from "react-redux";



import { login, loginout } from "../Store/Slices/formSlices";
import Login from "./LOgin";
import { useNavigate } from "react-router-dom";

function Home() {

    return(
        <>
        <Login/>
        </>
    )

}

export default Home;
