import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAmlfKdLqAHv33gKJpeaI4LdPK4xvLNXA4",
  authDomain: "number-guessing-game-a285c.firebaseapp.com",
  projectId: "number-guessing-game-a285c",
  storageBucket: "number-guessing-game-a285c.firebasestorage.app",
  messagingSenderId: "1091410377872",
  appId: "1:1091410377872:web:de2fbbdef3cbfeaad92c15"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);