import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyD2EwDm3oOqli1G2nm7UA3Q84z3O-m8iak",
  authDomain: "moveception.firebaseapp.com",
  projectId: "moveception",
  storageBucket: "moveception.firebasestorage.app",
  messagingSenderId: "536648633250",
  appId: "1:536648633250:web:165d2fb4e499b3a3fa00fb",
  measurementId: "G-J2BR9W2RDG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;