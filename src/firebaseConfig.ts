
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth,GoogleAuthProvider  } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA-38X49fouXP5VfqYTGJiaQQvIowfGlYE",
    authDomain: "es6-b2-project-e7d9c.firebaseapp.com",
    projectId: "es6-b2-project-e7d9c",
    storageBucket: "es6-b2-project-e7d9c.firebasestorage.app",
    messagingSenderId: "1021793605941",
    appId: "1:1021793605941:web:aaa1c55eda3f0f380a947c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
