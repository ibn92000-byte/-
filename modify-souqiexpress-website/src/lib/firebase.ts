import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAIfkBI0WhxZr1hCyiuYcbVYAy3wXAJxCU",
  authDomain: "walid-shop.firebaseapp.com",
  projectId: "walid-shop",
  storageBucket: "walid-shop.firebasestorage.app",
  messagingSenderId: "3705207162",
  appId: "1:3705207162:web:7b3a80ba4acea3e29c3ec3",
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;
