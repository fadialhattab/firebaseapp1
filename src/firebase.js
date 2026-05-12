import { initializeApp } from "firebase/app";

import { getAuth , GoogleAuthProvider , signInWithPopup , signOut,
    signInWithEmailAndPassword, createUserWithEmailAndPassword
 } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC6w92D4sYih0U8SikIy96gZoTqKetYmgE",
  authDomain: "project1-b7209.firebaseapp.com",
  projectId: "project1-b7209",
  storageBucket: "project1-b7209.firebasestorage.app",
  messagingSenderId: "35535269664",
  appId: "1:35535269664:web:c4f32586dbf5761fb13145"
};
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

//login with google service
const provider = new GoogleAuthProvider()

export const loginWithGoogle = ()=> signInWithPopup(auth,provider)
export const logout = ()=> signOut(auth)

//login with email and password

export const registerWithEmail = 
(email,password)=> createUserWithEmailAndPassword(auth, email,password)

export const loginWithEmail = 
(email,password)=> signInWithEmailAndPassword(auth,email,password)