import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyALHCAp5gnofsGmO5izfhWprRjRV3hilEU",
  authDomain: "farmtalk-6715a.firebaseapp.com",
  projectId: "farmtalk-6715a",
  storageBucket: "farmtalk-6715a.firebasestorage.app",
  messagingSenderId: "712082317926",
  appId: "1:712082317926:web:b6cbb66f87431e3f26c3a7",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app); 
