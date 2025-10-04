// src/firebase.ts
import * as admin from "firebase-admin";

if (!admin.apps.length) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!)
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
    });

    // If running in GCP with default credentials, admin.initializeApp() can be used without args.
    if (!admin.apps.length) {
        admin.initializeApp();
    }
}

export const db = admin.firestore();
export const Timestamp = admin.firestore.Timestamp;
