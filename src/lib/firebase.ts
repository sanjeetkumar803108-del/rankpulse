import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: 'AIzaSyDdfZAs8WqLE3bs0Guix3StsYTKBYTJCNA',
  authDomain: 'rankpulse-india.firebaseapp.com',
  projectId: 'rankpulse-india',
  storageBucket: 'rankpulse-india.firebasestorage.app',
  messagingSenderId: '1089020282935',
  appId: '1:1089020282935:android:e6c492f8bac18c7a8657b2',
} as const;

export const firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
