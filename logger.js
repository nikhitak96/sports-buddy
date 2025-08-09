// Logs every action

console.log("✅ logger.js loaded");


// logger.js
// Import Firebase config
import { db } from './firebase-config.js';

// Import Firestore methods

import {
  collection,
  addDoc,
  Timestamp // ✅ use Firestore Timestamp
} from "https://www.gstatic.com/firebasejs/9.6.10/firebase-firestore.js";

// Export reusable log function
export async function logAction(user, action, details = {}) {
  const log = {
    user,
    action,
    details,
    timestamp: Timestamp.now() // ✅ Firestore-native timestamp
  };

  try {
    await addDoc(collection(db, "logs"), log); // Store log in 'logs' collection
    console.log("✅ Log saved:", log);
  } catch (err) {
    console.error("❌ Logging failed:", err);
  }
}

