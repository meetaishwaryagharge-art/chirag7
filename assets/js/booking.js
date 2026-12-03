import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

// Does nothing until the config values are pasted in; email keeps working meanwhile.
if (!firebaseConfig.apiKey.startsWith("PASTE")) {
  const db = getFirestore(initializeApp(firebaseConfig));
  window.saveBooking = booking => Promise.race([
    addDoc(collection(db, "bookings"), { ...booking, status: "New", createdAt: serverTimestamp() }),
    new Promise((_, reject) => setTimeout(() => reject(new Error("Firestore timeout")), 8000))
  ]);
}
