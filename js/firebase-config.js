import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyBClNjHj_fKm3dOVQbXv8c_DGQ8R6mjBlQ",
  authDomain: "angel-spa-uy.firebaseapp.com",
  projectId: "angel-spa-uy",
  storageBucket: "angel-spa-uy.firebasestorage.app",
  messagingSenderId: "152757392721",
  appId: "1:152757392721:web:9d7725d9b40ffd9e41af70"
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;

export { app, auth, db };
