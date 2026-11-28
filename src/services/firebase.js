import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyAH4ULT9xxpEQQu1smldFWAIKJ5udzpPsg',
  authDomain: 'my-expense-tracker-46830.firebaseapp.com',
  projectId: 'my-expense-tracker-46830',
  storageBucket: 'my-expense-tracker-46830.firebasestorage.app',
  messagingSenderId: '646081692457',
  appId: '1:646081692457:web:6a490004efc721c2de2d38',
  measurementId: 'G-8KP9FTF574',
};

export const app = initializeApp(firebaseConfig);

// Analytics is not supported in every environment (e.g. some test runners), so it is optional.
isSupported().then((ok) => ok && getAnalytics(app));
