// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  //   apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  apiKey: "AIzaSyAF_tpghYYLXA3rNqzHK1nWqz-A3utDgVE",
  authDomain: "seoulnwok.firebaseapp.com",
  projectId: "seoulnwok",
  storageBucket: "seoulnwok.firebasestorage.app",
  messagingSenderId: "779713414188",
  appId: "1:779713414188:web:742d3235a79429ccc7fd89",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
