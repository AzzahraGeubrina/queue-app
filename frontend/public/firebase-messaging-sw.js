importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
    apiKey: "AIzaSyAm3WcwhFHhCkuOfxekFee11SqHC_vohjQ",
    authDomain: "antrean-online-hdc.firebaseapp.com",
    projectId: "antrean-online-hdc",
    storageBucket: "antrean-online-hdc.firebasestorage.app",
    messagingSenderId: "614054883088",
    appId: "1:614054883088:web:e95fe4fefd201ffaf6ff95",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
    self.registration.showNotification(payload.notification.title, {
        body: payload.notification.body,
        icon: "/logo.png"
    });
});