// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCeHHvS8BQXl_VV2axPfoKF5MBSDqy4KIY",
  authDomain: "form-62ceb.firebaseapp.com",
  projectId: "form-62ceb",
  storageBucket: "form-62ceb.firebasestorage.app",
  messagingSenderId: "852026729949",
  appId: "1:852026729949:web:11b182fc8aec7230868234"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//  const db = getFirestore(app);
 const auth = getAuth(app);
export {app,auth}