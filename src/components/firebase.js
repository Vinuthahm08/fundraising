import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBdjT4im9QicK35jn6GBNedgpWxFrNGCY4",
  authDomain: "fundraising-eb14c.firebaseapp.com",
  projectId: "fundraising-eb14c",
  storageBucket: "fundraising-eb14c.appspot.com",
  messagingSenderId: "1066876629425",
  appId: "1:1066876629425:web:6d15b6e4ad16683a94cd90",
  measurementId: "G-J9B66Z8Y36"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app); // Firestore
export const auth = getAuth(app);    // Authentication
