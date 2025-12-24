// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth,GoogleAuthProvider} from "firebase/auth"
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBKhtfrCHGmEh7ywtMRsfXIb3B51j8fK4A",
  authDomain: "clone-65d03.firebaseapp.com",
  projectId: "clone-65d03",
  storageBucket: "clone-65d03.firebasestorage.app",
  messagingSenderId: "753243869220",
  appId: "1:753243869220:web:66c60cab6dae90cbda48b1",
  measurementId: "G-B6X600PPBG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Additional 
export const auth = getAuth()
export const db = getFirestore(app) 
export const provider =  new GoogleAuthProvider()
