// ============================================================================
//  firebase-config.js – DEINE Firebase-Zugangsdaten
// ----------------------------------------------------------------------------
//  So kommst du an die Werte (einmalig, ca. 5 Minuten – Details in der README):
//  1. https://console.firebase.google.com → „Projekt hinzufügen“
//  2. Im Projekt auf das </>-Symbol („Web-App hinzufügen“) klicken
//  3. Den angezeigten Block „firebaseConfig“ hier unten einfügen
//
//  Diese Werte sind NICHT geheim (sie stehen bei jeder Firebase-Seite im
//  Browser). Geschützt werden deine Daten über die Firestore-Regeln
//  (Datei firestore.rules).
// ============================================================================

window.FIREBASE_CONFIG = {
    apiKey: "AIzaSyCxnqELm9ggtvWplFw6TLkaHiE38lANQBA",
    authDomain: "betriebswirt-39103.firebaseapp.com",
    projectId: "betriebswirt-39103",
    storageBucket: "betriebswirt-39103.firebasestorage.app",
    messagingSenderId: "220779784880",
    appId: "1:220779784880:web:0b851c4504b07fbcc0a975"
};

// Name deines Dashboards – erscheint im Login, in der Seitenleiste und im Browser-Tab
window.APP_NAME = "Betriebswirt";
