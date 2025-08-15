import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import type { Messaging } from "firebase/messaging";


const firebaseConfig = {
    apiKey: "AIzaSyAm3WcwhFHhCkuOfxekFee11SqHC_vohjQ",
    authDomain: "antrean-online-hdc.firebaseapp.com",
    projectId: "antrean-online-hdc",
    storageBucket: "antrean-online-hdc.firebasestorage.app",
    messagingSenderId: "614054883088",
    appId: "1:614054883088:web:e95fe4fefd201ffaf6ff95",
    measurementId: "G-JDCXX0JZJT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const messaging: Messaging = getMessaging(app);

export { messaging, getToken, onMessage };