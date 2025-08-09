# 🏏 Sports Buddy

**Sports Buddy** is a web-based platform for managing and exploring sports events across cities and areas. This project focuses on admin-level functionalities like adding, updating, and deleting sports **events**, **categories**, **cities**, and **areas**, while ensuring **real-time logging** of all operations using Firebase.

---

## 📌 Features

- ✅ Admin CRUD operations for:
  - Events (with category, city, and area)
  - Categories (e.g., Outdoor, Indoor)
  - Cities (e.g., Mumbai, Pune)
  - Areas (e.g., Andheri East, Baner)
- ✅ Action Logging: All activities (add/update/delete/login) are logged in Firestore
- ✅ Modular and clean JavaScript code
- ✅ Firebase Firestore as backend database
- ✅ Firebase Authentication for login/logout
- ✅ Fully responsive UI using HTML + CSS
- ✅ Project follows clean coding standards, is testable and maintainable

---

## 🚀 Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend / DB**: Firebase (Firestore, Auth)
- **Hosting**: Firebase Hosting (optional)
- **Logging**: Firestore `logs` collection

---

## 📂 Folder Structure

sports-buddy/
├── index.html
├── admin.html
├── login.html
├── style.css
├── admin.js
├── firebase-config.js
├── logger.js
└── README.md


---

## 🔧 Firebase Setup Instructions (Step-by-Step)

### 1. ✅ Create Firebase Project
- Go to [Firebase Console](https://console.firebase.google.com/)
- Click **Add project** → Enter project name: `sports-buddy`
- Choose **Disable Google Analytics** → Click **Create Project**

### 2. 🔥 Add Web App
- Inside Firebase, click **</> Add App**
- Name it `sports-buddy-app`
- Choose **Use script tag** (not npm)
- Firebase will show a config script – copy this into `firebase-config.js`

### 3. 🔐 Enable Authentication
- Go to **Authentication > Sign-in method**
- Enable **Email/Password**
- (Optional) Add sample users under **Users** tab

### 4. 🗃️ Setup Firestore
- Go to **Firestore Database > Create Database**
- Choose **Start in test mode**
- Region: `asia-south1 (Mumbai)`
- Click **Next** → Done

### 5. 🔐 Firestore Rules

Update rules to allow read/write (for testing):

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 8, 10);
    }
  }
}

🧪 How to Use the Admin Panel
🔑 Login
Open login.html

Use credentials from Firebase Auth

🛠 Admin Panel (admin.html)
You can:

➕ Add a new event (e.g., Cricket Match in Pune, Outdoor, Baner)

✏️ Edit any event

🗑️ Delete unwanted entries


📝 Example Input
Section	Sample Input
Event-	Friends Meetup in Pune
Category-	Outdoor
City-	Pune
Area-	Baner

📋 Action Logs
All actions are recorded in the logs collection. Each entry contains:

Timestamp

User (currently set as admin)

Action (e.g., Added Area, Deleted Event)


🧪 Testing
✅ Tested in Chrome & Edge

✅ CRUD operations for all sections working

✅ Logs saved with timestamps and actions in Firestore