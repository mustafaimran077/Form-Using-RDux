import { createUserWithEmailAndPassword } from "firebase/auth/cordova";
import React, { use, useState } from "react";
import { auth } from "../Config/FirebaseConfig";
import { useDispatch } from "react-redux";
import { login } from "../Store/Slices/formSlices";
import { useNavigate } from "react-router-dom";


const Signup = () => {
    let [email, setEmail] = useState();

    let navigate = useNavigate();

    let [password, setPassword] = useState();

    let [name, setName] = useState();

    let dispatch = useDispatch();


    let SignupHandler = (e) => {

        e.preventDefault();

        if (!name || !email || !password) {

            alert("Required Fields Are Empty")
   
      return;

    }

       
createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {

dispatch(login({id:userCredential.uid, email : userCredential.email}))

alert("SignUP Successfully");
    
    


  
  
    
  })
  .catch((error) => {
   
    const errorMessage = error.message;
       console.log(errorMessage);
       

    console.log(error);
    
   
  });


    }
    return (

        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-teal-500 to-green-600 p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
                <h2 className="text-3xl font-bold text-center text-gray-800">Sign Up</h2>
                <p className="text-sm text-gray-500 text-center mt-2">Create your account</p>

                <form onSubmit={SignupHandler} className="mt-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input  onChange={(e)=>setName(e.target.value)}
                            type="text"
                            placeholder="Enter your name"
                            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input  onChange={(e)=>setEmail(e.target.value)}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input  onChange={(e)=>setPassword(e.target.value)}
                            type="password"
                            placeholder="Create a password"
                            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
                        />
                    </div>

                    <button
                    onClick={()=>navigate("/signup")}
                        type="submit"
                        className="w-full py-2 mt-4 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 transition"
                    >
                        Sign Up
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Signup;