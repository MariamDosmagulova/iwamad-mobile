import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDIlvYijTGhXPRdl3Zj--OrfeFrwkcbOkY",
  authDomain: "iwamad-chat-67802.firebaseapp.com",
  databaseURL: "https://iwamad-chat-67802-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "iwamad-chat-67802",
  storageBucket: "iwamad-chat-67802.firebasestorage.app",
  messagingSenderId: "403900174695",
  appId: "1:403900174695:web:354306fa2018367d51dfc2",
  measurementId: "G-Q8MWW42SW1"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });