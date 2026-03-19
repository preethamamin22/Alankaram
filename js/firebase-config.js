// Firebase Configuration for Alankaram Jewelry
// Replace these values with your own Firebase project credentials
// Go to: https://console.firebase.google.com > Project Settings > Your Apps > Web App

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc, query, where, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

export { 
  db, storage, auth,
  collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc, query, where, orderBy, serverTimestamp,
  ref, uploadBytes, getDownloadURL, deleteObject,
  signInWithEmailAndPassword, signOut, onAuthStateChanged
};

// ─── DEMO DATA (used when Firebase not configured) ───────────────────────────
// This demo data allows the site to function without Firebase configured
export const DEMO_PRODUCTS = [
  {
    id: "p1",
    name: "Royal Kundan Necklace",
    price: 4999,
    category: "necklaces",
    description: "A breathtaking piece adorned with hand-set Kundan stones in 22kt gold plating. Each stone is carefully selected for its brilliance, making this necklace a timeless heirloom.",
    image: "images/necklace_1.png",
    featured: true
  },
  {
    id: "p2",
    name: "Emerald Drop Necklace",
    price: 6499,
    category: "necklaces",
    description: "A stunning emerald green gemstone pendant suspended from a delicate layered gold chain. Perfect for both formal occasions and everyday luxury.",
    image: "images/necklace_2.png",
    featured: true
  },
  {
    id: "p3",
    name: "Crescent Moon Necklace",
    price: 2999,
    category: "necklaces",
    description: "Minimalist crescent moon pendant on an ultra-fine gold chain. A modern symbol of elegance and celestial beauty.",
    image: "images/necklace_3.png",
    featured: false
  },
  {
    id: "p4",
    name: "Pearl Drop Earrings",
    price: 3499,
    category: "earrings",
    description: "Lustrous freshwater pearls suspended from golden hooks, exuding timeless sophistication. Each pearl is hand-selected for its perfect shape and luster.",
    image: "images/earring_1.png",
    featured: true
  },
  {
    id: "p5",
    name: "Ruby Chandelier Earrings",
    price: 5999,
    category: "earrings",
    description: "Dramatic chandelier earrings featuring genuine rubies set in intricate gold filigree. A statement piece for those who dare to shine.",
    image: "images/earring_2.png",
    featured: true
  },
  {
    id: "p6",
    name: "Pearl Stud Earrings",
    price: 1999,
    category: "earrings",
    description: "Classic pearl studs in 18kt gold settings. The epitome of understated elegance — a must-have for every jewelry collection.",
    image: "images/earring_3.png",
    featured: false
  }
];
