// Initialize Firebase app and export modules

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-firestore.js";


//  web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyAOHQfKCAl22wDGuV-pC-ZxvzkHcEcibxg",
    authDomain: "sports-buddy-80f73.firebaseapp.com",
    projectId: "sports-buddy-80f73",
    storageBucket: "sports-buddy-80f73.firebasestorage.app",
    messagingSenderId: "508120493499",
    appId: "1:508120493499:web:f3fe7d51ba621a80a4e89e"
  };

  // Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);