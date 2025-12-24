import { signInWithPopup } from "firebase/auth";
import React from "react";
import GoogleButton from "react-google-button";
import { auth,provider } from "../firebase";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/appSlice";
const Login = () => {
    const dispatch = useDispatch();
  const SignInWithGoogle = async () => {
    try {
        const res = await signInWithPopup(auth,provider)
        
        dispatch(setUser({
            dispName:res.user.displayName,
            email:res.user.email,
            photo:res.user.photoURL,
        }))
        
    } catch (error) {
      console.log(error);
    }
  };
return (
  <div className="h-screen w-screen bg-gradient-to-r from-blue-100 to-purple-200 flex items-center justify-center">
    <div className="bg-white shadow-xl p-10 rounded-2xl w-[90%] max-w-sm text-center">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Welcome to Gmail App</h1>
      <p className="text-sm text-gray-600 mb-8">Sign in with your Google account to continue</p>
      <div className="flex justify-center">
        <GoogleButton onClick={SignInWithGoogle} />
      </div>
    </div>
  </div>
);
};

export default Login;




