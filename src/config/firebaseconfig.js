
// en este archivo se configura Firebase con las variables de entorno
// importar todo lo nesesario para la configuración de Firebase;

// para local host 
// // firebase.js
// const { initializeApp, applicationDefault } = require('firebase-admin/app');
// const { getFirestore } = require('firebase-admin/firestore');
// require('dotenv').config();

// // Inicializa la app de Firebase Admin
// initializeApp({
//     credential: applicationDefault()
// });

// const db = getFirestore();

// module.exports = { db };

// src/config/firebaseconfig.js
const admin = require('firebase-admin');
require('dotenv').config();

let serviceAccount;

// Verifica si la variable está definida
if (process.env.FIREBASE_KEY_JSON) {
  serviceAccount = JSON.parse(process.env.FIREBASE_KEY_JSON);
} else {
  throw new Error("❌ No se encontró FIREBASE_KEY_JSON en las variables de entorno");
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = { db };


