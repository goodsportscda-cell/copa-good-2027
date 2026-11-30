import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// ============================================================================
// CONFIGURACIÓN DE FIREBASE (Plan Gratuito Spark - Solo Firestore)
// ============================================================================
export const firebaseConfig = {
  apiKey: 'AIzaSyBry90VC4ymni7Kfm4strPIwBVoRxs9E0M',
  authDomain: 'copa-verano-2027.firebaseapp.com',
  projectId: 'copa-verano-2027',
  storageBucket: 'copa-verano-2027.firebasestorage.app',
  messagingSenderId: '973546637034',
  appId: '1:973546637034:web:3da414e96279665554f993',
};

// Detecta si ya pegaste tus credenciales reales de Firebase
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith('TU_') &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith('TU_')
);

let app = null;
let db = null;

if (isFirebaseConfigured) {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  db = getFirestore(app);
}

export { app, db };
