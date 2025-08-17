import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../Store/Slices/formSlices";
import { signInWithEmailAndPassword } from "firebase/auth/web-extension";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../Config/FirebaseConfig";

const Login = () => {

    let [email,setEmail] = useState() ;
    let [password,setPassword] = useState() ;
    let navigate = useNavigate();
      const dispatch = useDispatch();


    const loginHandler = async (e)=>{
        e.preventDefault();

         if ( !email || !password) {

            alert("Required Fields Are Empty")
   
      return;

    }
try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      dispatch(login({ email: userCredential.user.email, uid: userCredential.user.uid }));
      alert("Login successful!");
    } catch (err) {
      alert(err.message);
    }
  }

    
  return (

    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800">Login</h2>
        <p className="text-sm text-gray-500 text-center mt-2">Welcome back!</p>

        <form onSubmit={loginHandler} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input onChange={(e)=>setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input onChange={(e)=>setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <button
          onClick={()=>navigate("/")}
            type="submit"
            className="w-full py-2 mt-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition"
          >
            Login
          </button>

         <h5>
            Doesn't Have An Account , Click Here 
             <Link to="/signup" className="text-blue-600 underline ps-5">
            Signup
          </Link>
         </h5>
        </form>
      </div>
    </div>
  );
};

export default Login;