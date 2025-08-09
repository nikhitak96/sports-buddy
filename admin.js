// admin.js

// Import Firebase and Firestore functions
import { db } from './firebase-config.js';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  Timestamp
} from "https://www.gstatic.com/firebasejs/9.6.10/firebase-firestore.js";

import { logAction } from './logger.js'; // Logging function for every action

// ========== EVENTS SECTION ==========

// References to event form and event list UI elements
const eventForm = document.getElementById("eventForm");
const eventList = document.getElementById("eventList");

// Track if editing an event; holds event ID if editing
let editingEventId = null;

// Handle event form submission (Add or Update)
eventForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Get input values and trim whitespace
  const name = document.getElementById("eventName").value.trim();
  const category = document.getElementById("eventCategory").value.trim();
  const city = document.getElementById("eventCity").value.trim();
  const area = document.getElementById("eventArea").value.trim();

  // Validate inputs
  if (!name || !category || !city || !area) {
    alert("Please fill all event fields");
    return;
  }

  try {
    if (editingEventId) {
      // Update existing event in Firestore
      await updateDoc(doc(db, "events", editingEventId), { name, category, city, area });
      console.log("🟢 Updating event with ID:", editingEventId);

      await logAction("admin", "Updated Event", { id: editingEventId, name, category, city, area });
      editingEventId = null; // Reset editing state
    } else {
      // Add new event to Firestore
      await addDoc(collection(db, "events"), { name, category, city, area });
      console.log("🟢 Added new event:", name);

      await logAction("admin", "Added Event", { name, category, city, area });
    }
    eventForm.reset(); // Clear form inputs
    fetchEvents(); // Refresh event list
  } catch (err) {
    console.error("❌ Event save failed:", err);
    alert("Error saving event. Check console.");
  }
});

// Fetch and display all events
async function fetchEvents() {
  eventList.innerHTML = ""; // Clear existing list
  try {
    const snapshot = await getDocs(collection(db, "events"));
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const li = document.createElement("li");

      // Display event info with Edit and Delete buttons
      li.innerHTML = `
        <b>${data.name}</b> (${data.category}, ${data.city}, ${data.area})
        <button onclick="editEvent('${docSnap.id}', '${data.name}', '${data.category}', '${data.city}', '${data.area}')">✏️</button>
        <button onclick="deleteEvent('${docSnap.id}')">🗑️</button>
      `;
      eventList.appendChild(li);
    });
  } catch (err) {
    console.error("❌ Failed to fetch events:", err);
  }
}
fetchEvents(); // Initial fetch on page load

// Delete event by ID
window.deleteEvent = async function(id) {
  try {
    await deleteDoc(doc(db, "events", id));
    console.log("🟢 Deleted event:", id);

    await logAction("admin", "Deleted Event", { id });
    fetchEvents(); // Refresh list
  } catch (err) {
    console.error("❌ Delete event failed:", err);
  }
};

// Prepare form to edit event
window.editEvent = function(id, name, category, city, area) {
  document.getElementById("eventName").value = name;
  document.getElementById("eventCategory").value = category;
  document.getElementById("eventCity").value = city;
  document.getElementById("eventArea").value = area;

  editingEventId = id; // Set editing event ID
};

// ========== CATEGORIES SECTION ==========

const categoryForm = document.getElementById("categoryForm");
const categoryList = document.getElementById("categoryList");
let editingCategoryId = null;

// Add or update category
categoryForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("categoryName").value.trim();
  if (!name) {
    alert("Please enter a category name");
    return;
  }

  try {
    if (editingCategoryId) {
      await updateDoc(doc(db, "categories", editingCategoryId), { name });
      console.log("🟢 Updated category:", editingCategoryId);

      await logAction("admin", "Updated Category", { id: editingCategoryId, name });
      editingCategoryId = null;
    } else {
      await addDoc(collection(db, "categories"), { name });
      console.log("🟢 Added category:", name);

      await logAction("admin", "Added Category", { name });
    }
    categoryForm.reset();
    fetchCategories();
  } catch (err) {
    console.error("❌ Category save failed:", err);
  }
});

// Fetch and display categories
async function fetchCategories() {
  categoryList.innerHTML = "";
  try {
    const snapshot = await getDocs(collection(db, "categories"));
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const li = document.createElement("li");
      li.innerHTML = `
        ${data.name}
        <button onclick="editCategory('${docSnap.id}', '${data.name}')">✏️</button>
        <button onclick="deleteCategory('${docSnap.id}')">🗑️</button>
      `;
      categoryList.appendChild(li);
    });
  } catch (err) {
    console.error("❌ Failed to fetch categories:", err);
  }
}
fetchCategories();

window.deleteCategory = async function(id) {
  try {
    await deleteDoc(doc(db, "categories", id));
    console.log("🟢 Deleted category:", id);

    await logAction("admin", "Deleted Category", { id });
    fetchCategories();
  } catch (err) {
    console.error("❌ Delete category failed:", err);
  }
};

window.editCategory = function(id, name) {
  document.getElementById("categoryName").value = name;
  editingCategoryId = id;
};

// ========== CITIES SECTION ==========

const cityForm = document.getElementById("cityForm");
const cityList = document.getElementById("cityList");
let editingCityId = null;

// Add or update city
cityForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("cityName").value.trim();
  if (!name) {
    alert("Please enter a city name");
    return;
  }

  try {
    if (editingCityId) {
      await updateDoc(doc(db, "cities", editingCityId), { name });
      console.log("🟢 Updated city:", editingCityId);

      await logAction("admin", "Updated City", { id: editingCityId, name });
      editingCityId = null;
    } else {
      await addDoc(collection(db, "cities"), { name });
      console.log("🟢 Added city:", name);

      await logAction("admin", "Added City", { name });
    }
    cityForm.reset();
    fetchCities();
  } catch (err) {
    console.error("❌ City save failed:", err);
  }
});

// Fetch and display cities
async function fetchCities() {
  cityList.innerHTML = "";
  try {
    const snapshot = await getDocs(collection(db, "cities"));
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const li = document.createElement("li");
      li.innerHTML = `
        ${data.name}
        <button onclick="editCity('${docSnap.id}', '${data.name}')">✏️</button>
        <button onclick="deleteCity('${docSnap.id}')">🗑️</button>
      `;
      cityList.appendChild(li);
    });
  } catch (err) {
    console.error("❌ Failed to fetch cities:", err);
  }
}
fetchCities();

window.deleteCity = async function(id) {
  try {
    await deleteDoc(doc(db, "cities", id));
    console.log("🟢 Deleted city:", id);

    await logAction("admin", "Deleted City", { id });
    fetchCities();
  } catch (err) {
    console.error("❌ Delete city failed:", err);
  }
};

window.editCity = function(id, name) {
  document.getElementById("cityName").value = name;
  editingCityId = id;
};

// ========== AREAS SECTION ==========

// Get references to form and list elements
const areaForm = document.getElementById("areaForm");
const areaList = document.getElementById("areaList");

// To track if we are editing an existing area
let editingAreaId = null;

// Add or update area
areaForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("areaName").value.trim();
  if (!name) {
    alert("Please enter an area name");
    return;
  }

  try {
    if (editingAreaId) {
      await updateDoc(doc(db, "areas", editingAreaId), { name });
      console.log("🟢 Updated area:", editingAreaId);

      await logAction("admin", "Updated Area", { id: editingAreaId, name });
      editingAreaId = null;
    } else {
      await addDoc(collection(db, "areas"), { name });
      console.log("🟢 Added area:", name);

      await logAction("admin", "Added Area", { name });
    }
    areaForm.reset();
    fetchAreas();
  } catch (err) {
    console.error("❌ Area save failed:", err);
  }
});


// Fetch and display areas
async function fetchAreas() {
  areaList.innerHTML = "";   // Clear existing area list
  try {
    const snapshot = await getDocs(collection(db, "areas"));
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const li = document.createElement("li");
      li.innerHTML = `
        ${data.name}
        <button onclick="editArea('${docSnap.id}', '${data.name}')">✏️</button>
        <button onclick="deleteArea('${docSnap.id}')">🗑️</button>
      `;
      areaList.appendChild(li);
    });
  } catch (err) {
    console.error("❌ Failed to fetch areas:", err);
  }
}
fetchAreas();

window.deleteArea = async function(id) {
  try {
    await deleteDoc(doc(db, "areas", id));
    console.log("🟢 Deleted area:", id);

    await logAction("admin", "Deleted Area", { id });
    fetchAreas();
  } catch (err) {
    console.error("❌ Delete area failed:", err);
  }
};

window.editArea = function(id, name) {
  document.getElementById("areaName").value = name;
  editingAreaId = id;
};

// ========== LOGS SECTION ==========
//Display logs from Firestore


const logList = document.getElementById("logList");

async function fetchLogs() {
  logList.innerHTML = ""; // Clear current logs
  try {
    const snapshot = await getDocs(collection(db, "logs"));

    snapshot.forEach((docSnap) => {
      const log = docSnap.data();
      const li = document.createElement("li");

      // Convert Firestore timestamp to readable format
      const timestamp = log.timestamp?.toDate?.().toLocaleString?.() || "No time";

      li.textContent = `${timestamp} | ${log.user} | ${log.action}`;
      logList.appendChild(li);
    });
  } catch (err) {
    console.error("❌ Failed to fetch logs:", err);
  }
}
fetchLogs();


