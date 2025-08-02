import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDjKllurX860aK-GLoHSWrG7Qj2PwypTpU",
  authDomain: "blocrealty-admin.firebaseapp.com",
  projectId: "blocrealty-admin",
  storageBucket: "blocrealty-admin.firebasestorage.app",
  messagingSenderId: "614833578218",
  appId: "1:614833578218:web:950262c9dadf31ca40b793",
  measurementId: "G-YN1WH9R57Z"
};

// ✅ Prevent duplicate app initialization
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };