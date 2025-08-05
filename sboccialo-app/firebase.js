// Firebase configuration and initialization
//
// This module centralizes initialization of the Firebase app and exports
// commonly used services such as authentication and Firestore.  To use
// Firebase services elsewhere in the app, import from this module
// (e.g. `import { auth, db } from './firebase';`).  The configuration
// values below are placeholders; you should replace them with your own
// Firebase project credentials from the Firebase console.

import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace the following configuration with your Firebase project details.
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

let app;

/**
 * Initialize the Firebase app if it hasn't been initialized yet.  This
 * function should be called once at application startup before any
 * Firebase services are used.  The returned app instance is also used
 * to retrieve service instances such as auth and Firestore.
 */
export function initFirebase() {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  return app;
}

// Export commonly used services for convenience
export const auth = getAuth();
export const db = getFirestore();