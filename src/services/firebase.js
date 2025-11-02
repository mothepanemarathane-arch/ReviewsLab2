import { initializeApp } from "firebase/app";
import { getFirestore, serverTimestamp } from "firebase/firestore";

//Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOzBUGfk7olIzYzKbLfRNuWz3sJ-z-2cI",
  authDomain: "reviewslab2-158f5.firebaseapp.com",
  projectId: "reviewslab2-158f5",
  storageBucket: "reviewslab2-158f5.appspot.com",
  messagingSenderId: "793783757008",
  appId: "1:793783757008:web:f02be2d558613f8da196d5"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

//Initialize Firestore database
const db = getFirestore(app);

//Export both for use in other files
export { db, serverTimestamp };
