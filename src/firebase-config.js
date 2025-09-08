// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics"; 
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDCS8kJg57xo3uNI2cqwT67Be75f8Qvdzw",
  authDomain: "react-firebase-ccf94.firebaseapp.com",
  projectId: "react-firebase-ccf94",
  storageBucket: "react-firebase-ccf94.firebasestorage.app",
  messagingSenderId: "940131180120",
  appId: "1:940131180120:web:3ba8c589dc88eae9cdb42d",
  measurementId: "G-F8BEMLWL2B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);