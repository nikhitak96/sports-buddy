// Register/Login logic

// auth.js
import { auth } from './firebase-config.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-auth.js";
import { logAction } from './logger.js';

document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        logAction(email, "User Registration", {});
        alert("User registered!");
      } catch (err) {
        alert(err.message);
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      try {
        await signInWithEmailAndPassword(auth, email, password);
        logAction(email, "User Login", {});
        alert("Logged in!");
        window.location.href = "admin.html"; // Redirect
      } catch (err) {
        alert(err.message);
      }
    });
  }
});
