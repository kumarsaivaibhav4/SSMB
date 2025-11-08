// Firebase configuration and initialization
// This file sets up Firebase with the provided credentials
import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration from user's project
const firebaseConfig = {
  apiKey: "AIzaSyA6CXsk31fTneqENMUxrcQWwpoMmBfKQdY",
  authDomain: "ksvk-c1a90.firebaseapp.com",
  projectId: "ksvk-c1a90",
  storageBucket: "ksvk-c1a90.firebasestorage.app",
  messagingSenderId: "1001035597377",
  appId: "1:1001035597377:web:badda2f05751f7461968c0",
  measurementId: "G-7G39BKTE5X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Set persistence to LOCAL so users stay logged in
setPersistence(auth, browserLocalPersistence).catch((error) => {
  console.error('Error setting persistence:', error);
});

// Initialize Firestore Database
export const db = getFirestore(app);

export default app;
