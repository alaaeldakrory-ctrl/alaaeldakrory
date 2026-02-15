
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, doc, setDoc, deleteDoc } from "firebase/firestore";
import { JournalEntry } from "../types";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBtl7Bh4A2h7B2NxcXxXq8io1FnjFQWbB8",
  authDomain: "ramadan-9e13c.firebaseapp.com",
  projectId: "ramadan-9e13c",
  storageBucket: "ramadan-9e13c.firebasestorage.app",
  messagingSenderId: "602168212329",
  appId: "1:602168212329:web:815444e118a8a8f13b9bf8",
  measurementId: "G-7RB7E6B8TN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

const provider = new GoogleAuthProvider();

export const loginWithGoogle = () => {
  return signInWithPopup(auth, provider);
};

export const logout = () => {
  return signOut(auth);
};

export const onAuth = (callback: (user: any) => void) => {
    return onAuthStateChanged(auth, callback);
}

export const saveJournalToDb = (userId: string, journal: JournalEntry) => {
  if (!userId) return Promise.reject("User not logged in");
  // Use a composite ID for the document to ensure one entry per Ramadan day
  const journalDocRef = doc(db, "users", userId, "journals", `day-${journal.ramadanDay}`);
  return setDoc(journalDocRef, journal, { merge: true });
};

export const fetchJournalsFromDb = async (userId: string): Promise<JournalEntry[]> => {
  if (!userId) return [];
  const q = query(collection(db, "users", userId, "journals"), orderBy("ramadanDay", "desc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as JournalEntry));
};

export const deleteJournalFromDb = (userId: string, ramadanDay: number) => {
  if (!userId) return Promise.reject("User not logged in");
  const journalDocRef = doc(db, "users", userId, "journals", `day-${ramadanDay}`);
  return deleteDoc(journalDocRef);
};

