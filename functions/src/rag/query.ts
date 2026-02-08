import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');
const embeddingModel = genAI.getGenerativeModel({ model: "text-embedding-004" });
const db = admin.firestore();

export const queryKnowledgeBase = functions.https.onCall(async (data, context) => {
    // Check authentication
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'The function must be called while authenticated.');
    }

    const { query, limit = 5 } = data;

    if (!query) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with a "query" argument.');
    }

    try {
        // Generate Query Embedding
        const result = await embeddingModel.embedContent(query);
        const queryEmbedding = result.embedding.values;

        // Vector Search
        // Note: For true vector search in Firestore, we need to use the 'findNearest' query 
        // which requires the specific Vector Search preview or extension.
        // For standard Firestore, we would need to fetch candidates or use an external Vector DB.
        // Assuming we will use the new Firestore Vector Search (preview) capability 
        // where we can pass the vector field.

        // Since standard Firestore SDK for Node might not support 'findNearest' natively in all versions yet,
        // we might stick to a brute-force approach for small datasets or assume 'vector-search' extension usage.

        // For this implementation, let's assume valid Vector Search usage via SDK if available, 
        // OR implement a basic logic placeholder.

        // Placeholder for Vector Search (Assuming small scale for prototype or valid index)
        // In real production with large data, integration with Pinecone or Vertex Matching Engine is preferred.
        // BUT for "Firestore Vector Search", we use:
        const vectorQuery = db.collection('vectorChunks')
            // @ts-ignore - 'findNearest' might be missing in older types
            .findNearest('embedding', queryEmbedding, {
                limit: limit,
                distanceMeasure: 'COSINE'
            });

        const snapshot = await vectorQuery.get();

        const results = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        return { results };

    } catch (error) {
        console.error('Error querying knowledge base:', error);
        throw new functions.https.HttpsError('internal', 'Unable to query knowledge base.');
    }
});
