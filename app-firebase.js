import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyA944SqTjSCrdffMBc8_9--IHUSvgfKLzM",
    authDomain: "final-dragon-project.firebaseapp.com",
    projectId: "final-dragon-project",
    storageBucket: "final-dragon-project.firebasestorage.app",
    messagingSenderId: "543829038521",
    appId: "1:543829038521:web:e18023f92b6dc7442ed268",
    measurementId: "G-JRREQQDWMW"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);