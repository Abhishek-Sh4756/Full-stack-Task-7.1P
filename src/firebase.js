
import { initializeApp } from "firebase/app";
import {getAnalytics} from "firebase/analytics"
import { getAuth } from "firebase/auth";
import {getFirestore} from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyDs_GnsvkMe0g5CXoiYuEvylaV3Umjt11A",
  authDomain: "task-7-10ea7.firebaseapp.com",
  projectId: "task-7-10ea7",
  storageBucket: "task-7-10ea7.firebasestorage.app",
  messagingSenderId: "63506805139",
  appId: "1:63506805139:web:23305d481ce0ce4a2bb866",
    measurementId: "G-C39P5BLEGB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);


