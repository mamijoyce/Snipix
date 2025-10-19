import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAYOAo6AkmxksItzsFyxkIJ74SyHOI6Ow4",
  authDomain: "snipix-cd9ba.firebaseapp.com",
  projectId: "snipix-cd9ba",
  storageBucket: "snipix-cd9ba.firebasestorage.app",
  messagingSenderId: "690434116675",
  appId: "1:690434116675:web:bb659deb284dcc5061d8f6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
