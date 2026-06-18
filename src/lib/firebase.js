// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBsJkFmpwx_MdA-yZDffjj0wb1IfuSpWyk",
  authDomain: "world-library-55b7b.firebaseapp.com",
  projectId: "world-library-55b7b",
  storageBucket: "world-library-55b7b.firebasestorage.app",
  messagingSenderId: "1070408529590",
  appId: "1:1070408529590:web:91fadffc89ed1b11a11817",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
