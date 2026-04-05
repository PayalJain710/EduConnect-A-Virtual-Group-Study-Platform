// Import the functions you need from the Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // Import for Firebase Authentication
import { getFirestore } from "firebase/firestore"; // Import for Firestore Database

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC_vb0CylrU7Emj8NdjRJnYbh1apkvUfa0",
  authDomain: "study-group-app-c4e6d.firebaseapp.com",
  projectId: "study-group-app-c4e6d",
  storageBucket: "study-group-app-c4e6d.appspot.com", // Corrected storageBucket
  messagingSenderId: "325198438161",
  appId: "1:325198438161:web:32471c26a4da9f24df76b0",
  measurementId: "G-PHWLFN2ZY2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase services
const auth = getAuth(app); // Firebase Authentication instance
const db = getFirestore(app); // Firestore Database instance

// Export services for use in your application
export { auth, db };
