import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBPeyYY1NTiSz951RFvv7xCrmD7E6QaKhQ",
  authDomain: "itlacrush-1caa7.firebaseapp.com",
  projectId: "itlacrush-1caa7",
  storageBucket: "itlacrush-1caa7.firebasestorage.app",
  messagingSenderId: "321273026176",
  appId: "1:321273026176:web:72c371b8c9cbaa71e8f865"
};

// 3. Inicializar Firebase
const app = initializeApp(firebaseConfig);

// 4. Inicializar y Exportar los servicios para usarlos en otros archivos
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;