// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB4SR2AYnPCEV_UAaROqukScTJHFvL00us",
  authDomain: "project17-396ac.firebaseapp.com",
  projectId: "project17-396ac",
  storageBucket: "project17-396ac.firebasestorage.app",
  messagingSenderId: "643681624012",
  appId: "1:643681624012:web:a7c9794b9f616e1fe2c769",
  measurementId: "G-T1BEWTZXFR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);