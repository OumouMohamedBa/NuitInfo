import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyBNH6xgljWGwTpMJJe_pmoHovZX5ruq3Rk",
  authDomain: "projet-6c6db.firebaseapp.com",
  projectId: "projet-6c6db",
  storageBucket: "projet-6c6db.firebasestorage.app",
  messagingSenderId: "747713596030",
  appId: "1:747713596030:web:13dcb7158ec98ff840a62f",
  measurementId: "G-KDYF5VBQKJ"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;