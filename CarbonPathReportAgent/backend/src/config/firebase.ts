import * as admin from 'firebase-admin';
import * as path from 'path';

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
    try {
        // Check if we are in production (Cloud Run) or local
        // In Cloud Run, we use Application Default Credentials
        if (process.env.K_SERVICE || process.env.GOOGLE_CLOUD_PROJECT) {
            console.log('[Firebase] Running in Cloud Environment. Using Application Default Credentials.');
            admin.initializeApp();
        } else {
            // Local development: use service account
            const serviceAccountPath = path.join(__dirname, '../../service-account.json');
            console.log('[Firebase] Running locally. Loading service account from:', serviceAccountPath);

            // eslint-disable-next-line @typescript-eslint/no-var-requires
            const fs = require('fs');
            if (fs.existsSync(serviceAccountPath)) {
                admin.initializeApp({
                    credential: admin.credential.cert(serviceAccountPath)
                });
            } else {
                console.warn('[Firebase] Service account file not found. Trying default credentials...');
                admin.initializeApp();
            }
        }

        console.log('[Firebase] ✅ Initialized successfully');
    } catch (error) {
        console.error('[Firebase] ❌ Initialization failed:', error);
        // Do not crash, let it partial fail or retry? 
        // If firebase fails, the app might be useless.
        // But throwing here crashes the import.
    }
}

// Export firestore carefully. If init failed, this might throw if we call admin.firestore()
// So we check apps.length.
export const firestore = admin.apps.length ? admin.firestore() : {} as FirebaseFirestore.Firestore;
export const auth = admin.apps.length ? admin.auth() : {} as admin.auth.Auth;

if (!admin.apps.length) {
    console.warn('[Firebase] ⚠️ Firebase App not initialized. specific features will fail, but server will start.');
}
