// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
export const firebaseConfig = {
  apiKey: "AIzaSyCnfhf97dJrwu6EHhznc9dgVkjUkEGqaps",
  authDomain: "clashrun-fc90c.firebaseapp.com",
  projectId: "clashrun-fc90c",
  storageBucket: "clashrun-fc90c.firebasestorage.app",
  messagingSenderId: "192788163921",
  appId: "1:192788163921:web:f39af03dc9660c47733770",
  measurementId: "G-3X5YSYQ4KN"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);