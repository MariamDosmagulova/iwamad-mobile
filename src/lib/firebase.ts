import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyDIlvYijTGhXPRdl3Zj--OrfeFrwkcbOkY',
  authDomain: 'iwamad-chat-67802.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-67802-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-67802',
  storageBucket: 'iwamad-chat-67802.firebasestorage.app',
  messagingSenderId: '403900174695',
  appId: '1:403900174695:web:354306fa2018367d51dfc2',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);