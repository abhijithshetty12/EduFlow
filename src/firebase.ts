import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvtSY4QC4WHE8LbX6HmzkRm2raIfVIc14",
  authDomain: "eduflow-9325f.firebaseapp.com",
  projectId: "eduflow-9325f",
  storageBucket: "eduflow-9325f.firebasestorage.app",
  messagingSenderId: "966194151547",
  appId: "1:966194151547:web:1dffbe0d37e1f1e3b3e2de",
  measurementId: "G-S3YC8SV6WC"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase services
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const db = getFirestore(app);

export { app, analytics, auth, googleProvider, db };
