import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyALq64-7Zy3AxtjJHG-UsdXyQ5tp0IH8Eg",
  authDomain: "bloodchat-32199.firebaseapp.com",
  projectId: "bloodchat-32199",
  storageBucket: "bloodchat-32199.appspot.com",
  messagingSenderId: "864753153877",
  appId: "1:864753153877:web:c44599be79b97369c0e1dc",
  measurementId: "G-SBXPNLJXHG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
