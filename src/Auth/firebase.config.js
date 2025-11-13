// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCsy1UIE5qRPEOuR5I8rQBcc2X6DOUN9k0",
  authDomain: "elevate-business.firebaseapp.com",
  projectId: "elevate-business",
  storageBucket: "elevate-business.firebasestorage.app",
  messagingSenderId: "444851424935",
  appId: "1:444851424935:web:53deeaa4e86c0511e9d582"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
