// Import Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // ✅ ADD THIS


// Your config
const firebaseConfig = {
  apiKey: "AIzaSyBjb2aydPiT7gKj-T8gEreWhJ3PEKslPFQ",
  authDomain: "auditium-in.firebaseapp.com",
  projectId: "auditium-in",
  storageBucket: "auditium-in.firebasestorage.app",
  messagingSenderId: "299994153095",
  appId: "1:299994153095:web:c43c8a6f57f54d7a35f822"
};

// Initialize
const app = initializeApp(firebaseConfig);

// Export auth
export const auth = getAuth(app);

// ✅ ADD THIS (Firestore DB)
export const db = getFirestore(app);
console.log("🔥 Firebase loaded", db);
