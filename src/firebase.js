import { initializeApp } from "firebase/app";
// import this
import {
  getAuth,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc
} from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyDUUhOF7-UK7qXGd481AnGDPkHU5ojs79U",
  authDomain: "netflix-clone-ca80c.firebaseapp.com",
  projectId: "netflix-clone-ca80c",
  storageBucket: "netflix-clone-ca80c.firebasestorage.app",
  messagingSenderId: "678980632403",
  appId: "1:678980632403:web:a88f8bdb22385a5a8f2ba6"
};


const app = initializeApp(firebaseConfig);
// from here
const auth = getAuth(app);
const db = getFirestore(app);

const signUp = async (name, email, password) => {
  try {
    const response = await createUserWithEmailAndPassword(auth, email, password);
    const user = response.user;
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.error("Error signing up:", error);
    toast.error(error.code.split('/')[1].split('-').join(' '));
  }
}

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error("Error logging in:", error);
    toast.error(error.code.split('/')[1].split('-').join(' '));
  }
}
const logout = () => {
  signOut(auth);
}

    export { auth, db, login, signUp, logout };