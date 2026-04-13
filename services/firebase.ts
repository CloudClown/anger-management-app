import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, enableIndexedDbPersistence, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAyJooPvxQcJRNwYs-MV76aQk7HzviPx-U",
  authDomain: "calmcore-e501e.firebaseapp.com",
  projectId: "calmcore-e501e",
  storageBucket: "calmcore-e501e.firebasestorage.app",
  messagingSenderId: "98998156649",
  appId: "1:98998156649:web:c64bd98997a352d76e91f8",
  measurementId: "G-BXZ017BM1X",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let db: Firestore;
try {
  db = initializeFirestore(app, {
    cacheSizeBytes: 10 * 1024 * 1024,
  });
  enableIndexedDbPersistence(db).catch((err: any) => {
    if (err.code === 'failed-precondition') {
      console.warn('Firestore persistence failed: multiple tabs open');
    } else if (err.code === 'unimplemented') {
      console.warn('Firestore persistence not available');
    }
  });
} catch (err) {
  console.warn('Firestore initialization error:', err);
  db = initializeFirestore(app, {});
}

export { db, auth };
export default app;
