import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase';
import { INITIAL_TOURNAMENT_DATA } from '../data/initialData';
import { compressImage, blobToDataUrl } from '../utils/imageCompression';

const TOURNAMENT_DOC_PATH = ['tournaments', 'copa-good-2027'];
const LOCAL_STORAGE_KEY = 'copa_good_2027_data_v1';

export function subscribeTournament(onData, onError) {
  if (!isFirebaseConfigured || !db) {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : INITIAL_TOURNAMENT_DATA;
      if (!raw) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(parsed));
      }
      onData(parsed);
    } catch {
      onData(INITIAL_TOURNAMENT_DATA);
    }
    return () => {};
  }

  const docRef = doc(db, ...TOURNAMENT_DOC_PATH);
  return onSnapshot(
    docRef,
    (snapshot) => {
      if (snapshot.exists()) {
        onData(snapshot.data());
      } else {
        // Initialize Firestore document on first run
        setDoc(docRef, INITIAL_TOURNAMENT_DATA).catch(onError);
        onData(INITIAL_TOURNAMENT_DATA);
      }
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}

export async function saveTournamentData(nextData) {
  const payload = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };

  if (!isFirebaseConfigured || !db) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
    return payload;
  }

  const docRef = doc(db, ...TOURNAMENT_DOC_PATH);
  await setDoc(docRef, payload);
  return payload;
}

export async function uploadTournamentImage(file, _storagePath, compressionOptions = {}) {
  const compressedBlob = await compressImage(file, {
    maxWidth: 720,
    maxHeight: 720,
    quality: 0.7,
    ...compressionOptions,
  });

  // Se devuelve como string base64 (Data URL WebP) para guardar directo en Firestore sin usar Firebase Storage
  return blobToDataUrl(compressedBlob);
}
