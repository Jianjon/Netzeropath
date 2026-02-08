import * as admin from 'firebase-admin';

// Initialize Firebase Admin (Only once)
admin.initializeApp();

export { indexDocument } from './rag/indexDocument';
export { queryKnowledgeBase } from './rag/query';
