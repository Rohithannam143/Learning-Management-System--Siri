import admin from "firebase-admin";

let app;
export function getFirebaseAdminAuth(){
 const {FIREBASE_PROJECT_ID,FIREBASE_CLIENT_EMAIL,FIREBASE_PRIVATE_KEY}=process.env;
 if(!FIREBASE_PROJECT_ID||!FIREBASE_CLIENT_EMAIL||!FIREBASE_PRIVATE_KEY)
  throw new Error("Firebase Admin is not configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY.");
 if(!app){
  app=admin.apps.length?admin.app():admin.initializeApp({
   credential:admin.credential.cert({
    projectId:FIREBASE_PROJECT_ID,
    clientEmail:FIREBASE_CLIENT_EMAIL,
    privateKey:FIREBASE_PRIVATE_KEY.replace(/\\n/g,"\n")
   })
  });
 }
 return admin.auth(app);
}
