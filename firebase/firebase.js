// firebase/firebase.js


import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjgUil9M2jz_UO2XhH3TfehSR6SD-Is8w",
  authDomain: "civicai-1f094.firebaseapp.com",
  projectId: "civicai-1f094",
  storageBucket: "civicai-1f094.firebasestorage.app",
  messagingSenderId: "514521379607",
  appId: "1:514521379607:web:fa5757bedde2aa3c0fbd52",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;