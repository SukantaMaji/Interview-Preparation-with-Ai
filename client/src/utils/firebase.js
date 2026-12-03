
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interview-ai-5adbb.firebaseapp.com",
  projectId: "interview-ai-5adbb",
  storageBucket: "interview-ai-5adbb.firebasestorage.app",
  messagingSenderId: "1076690980905",
  appId: "1:1076690980905:web:7ab85cda9317a2c2114c38"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}