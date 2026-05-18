import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCaCrzqjHDcgUhjxWZXaybjcBabhGnb7-U",
  authDomain: "harboriq-fa163.firebaseapp.com",
  projectId: "harboriq-fa163",
  storageBucket: "harboriq-fa163.firebasestorage.app",
  messagingSenderId: "649950491383",
  appId: "1:649950491383:web:3c5b1257ccaa31843d99f2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);