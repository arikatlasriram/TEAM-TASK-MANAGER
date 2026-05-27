import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyArdtdNkPfH8Zc21Ohhrl0fr2d87LWarU0",
  authDomain: "team-task-manager-5ec6b.firebaseapp.com",
  projectId: "team-task-manager-5ec6b",
  storageBucket: "team-task-manager-5ec6b.firebasestorage.app",
  messagingSenderId: "794790170106",
  appId: "1:794790170106:web:c52d5406df0b25051d6843",
  measurementId: "G-LW5GG7TQLW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore
const db = getFirestore(app);

// Initialize Auth
const auth = getAuth(app);

export { app, analytics, db, auth };
