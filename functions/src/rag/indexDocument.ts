import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import * as pdf from 'pdf-parse';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API (Ensure GOOGLE_API_KEY is set in functions config)
// firebase functions:config:set google.api_key="AIza..."
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');
const embeddingModel = genAI.getGenerativeModel({ model: "text-embedding-004" });

const db = admin.firestore();

export const indexDocument = functions.storage.object().onFinalize(async (object) => {
    const fileBucket = object.bucket;
    const filePath = object.name; // e.g., documents/userId/docId.pdf
    const contentType = object.contentType;

    // Exit if not a PDF or if it's not in the documents folder
    if (!contentType?.startsWith('application/pdf') || !filePath?.startsWith('documents/')) {
        return console.log('This is not a PDF or not in documents folder.');
    }

    const fileName = filePath.split('/').pop();
    const bucket = admin.storage().bucket(fileBucket);

    console.log(`Processing file: ${filePath}`);

    try {
        // Download file to memory
        const [fileBuffer] = await bucket.file(filePath).download();

        // Parse PDF
        const data = await pdf(fileBuffer);
        const text = data.text;

        console.log(`Extracted ${text.length} characters.`);

        // Chunking Strategy (Simple overlapping windows)
        const chunks = chunkText(text, 500, 50);

        const batch = db.batch();
        const collectionRef = db.collection('vectorChunks');

        console.log(`Generated ${chunks.length} chunks. Generating embeddings...`);

        // Generate Embeddings & Store
        for (const chunk of chunks) {
            const result = await embeddingModel.embedContent(chunk);
            const embedding = result.embedding.values;

            const docRef = collectionRef.doc();
            batch.set(docRef, {
                content: chunk,
                embedding: embedding, // Firestore supports vector search with specific index
                metadata: {
                    source: filePath,
                    fileName: fileName,
                    createdAt: admin.firestore.FieldValue.serverTimestamp()
                }
            });
        }

        await batch.commit();
        console.log(`Successfully indexed ${chunks.length} chunks.`);

    } catch (error) {
        console.error('Error processing document:', error);
    }
});

function chunkText(text: string, chunkSize: number, overlap: number): string[] {
    const chunks: string[] = [];
    let start = 0;
    while (start < text.length) {
        chunks.push(text.slice(start, start + chunkSize));
        start += chunkSize - overlap;
    }
    return chunks;
}
