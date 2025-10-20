import admin from "firebase-admin";
import credentials from "../firebase-admin-cred.json" with { type: "json" };
let messaging = null;
// Initialize Firebase Admin SDK
try {
    // Only initialize if a real private key is provided
    if (credentials.private_key && !credentials.private_key.includes("YOUR_PRIVATE_KEY")) {
        const serviceAccount = {
            projectId: credentials.project_id,
            privateKey: credentials.private_key,
            clientEmail: credentials.client_email,
        };
        if (!admin.apps.length) {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount),
            });
        }
        messaging = admin.messaging();
        console.log("Firebase Admin SDK initialized successfully");
    }
    else {
        console.warn("Firebase Admin SDK: Skipping initialization (no valid credentials provided). Push notifications will be disabled.");
    }
}
catch (error) {
    console.error("Firebase Admin SDK initialization failed:", error);
    console.warn("Push notifications will be disabled.");
}
export { messaging };
