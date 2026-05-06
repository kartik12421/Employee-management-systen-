import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAIjlzW6VPWkeLRWIDj-L_U46yBbcBUgT8",
  authDomain: "ems-241e4.firebaseapp.com",
  projectId: "ems-241e4",
  storageBucket: "ems-241e4.firebasestorage.app",
  messagingSenderId: "102280531091",
  appId: "1:102280531091:web:8db6446d83bdd448539166"
};

export const app = initializeApp(firebaseConfig);

// we are connecting our application to database
export const db = getFirestore(app);
