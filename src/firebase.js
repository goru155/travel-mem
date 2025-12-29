// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    connectAuthEmulator,
} from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBzb2YVERqac6JN9YFrgrUz9a7GxbGJIro",
    authDomain: "trvmemproj.firebaseapp.com",
    projectId: "trvmemproj",
    storageBucket: "trvmemproj.firebasestorage.app",
    messagingSenderId: "848778462357",
    appId: "1:848778462357:web:87d3e164339135cf6b879c",
    measurementId: "G-55DH0WK4QX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

if (typeof window !== "undefined" && window.location.hostname === "localhost") {
    // Auth emulator (keeps signInWithPopup working; popup still uses Google)
    // Note: connectAuthEmulator must be called before any auth calls in dev.
    connectAuthEmulator(auth, "http://localhost:9099", { disableWarnings: true });

    // Firestore + Storage emulators
    connectFirestoreEmulator(db, "localhost", 8080);
    connectStorageEmulator(storage, "localhost", 9199);
}

/**
 * Convenience wrapper you can import:
 * await signInWithGoogle()
 * returns the firebase auth result.
 */
export async function signInWithGoogle() {
    return signInWithPopup(auth, googleProvider);
}