import { GoogleGenerativeAI } from '@google/generative-ai';
import { firestore } from '../config/firebase';
import { TextChunk } from './SemanticChunker';

export interface SearchResult {
    text: string;
    documentId: string;
    documentName: string;
    chunkIndex: number;
    metadata: any;
    score?: number;
}

export interface RAGResponse {
    answer: string;
    sources: Array<{
        documentName: string;
        chapter?: string;
        topic?: string;
        text: string;
    }>;
}

export class RAGService {
    private genAI: GoogleGenerativeAI;
    private embeddingModel: string = 'text-embedding-004';
    private generativeModel: string = 'gemini-2.0-flash-exp';

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
    }

    /**
     * Generate embedding for text
     */
    async generateEmbedding(text: string): Promise<number[]> {
        try {
            const model = this.genAI.getGenerativeModel({ model: this.embeddingModel });
            const result = await model.embedContent(text);
            return result.embedding.values;
        } catch (error) {
            console.error('[RAGService] Failed to generate embedding:', error);
            throw new Error('向量化失敗');
        }
    }

    /**
     * Index document chunks into Firestore
     */
    async indexDocument(
        documentId: string,
        documentName: string,
        chunks: TextChunk[]
    ): Promise<void> {
        console.log(`[RAGService] Indexing ${chunks.length} chunks for document: ${documentName}`);

        const BATCH_SIZE = 100;
        const collection = firestore.collection('document_embeddings');

        for (let i = 0; i < chunks.length; i += BATCH_SIZE) {
            const chunkBatch = chunks.slice(i, i + BATCH_SIZE);
            const writeBatch = firestore.batch();

            console.log(`[RAGService] Processing batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(chunks.length / BATCH_SIZE)}`);

            for (const chunk of chunkBatch) {
                try {
                    // Generate embedding
                    const embedding = await this.generateEmbedding(chunk.text);

                    // Create document reference
                    const docRef = collection.doc();

                    // Prepare data
                    const data = {
                        documentId,
                        documentName,
                        chunkIndex: chunk.index,
                        text: chunk.text,
                        embedding,
                        metadata: chunk.metadata,
                        createdAt: new Date()
                    };

                    writeBatch.set(docRef, data);
                } catch (error) {
                    console.error(`[RAGService] Failed to process chunk ${chunk.index}:`, error);
                    // Continue with other chunks
                }
            }

            // Commit batch
            try {
                await writeBatch.commit();
                console.log(`[RAGService] Committed batch ${Math.floor(i / BATCH_SIZE) + 1}`);
            } catch (error) {
                console.error(`[RAGService] Failed to commit batch:`, error);
                throw error;
            }
        }

        console.log(`[RAGService] Successfully indexed ${chunks.length} chunks`);
    }

    /**
     * Index generated content (overwrites previous version)
     */
    async indexContent(
        documentId: string,
        documentName: string,
        chunks: TextChunk[]
    ): Promise<void> {
        console.log(`[RAGService] Indexing content: ${documentName} (${documentId})`);

        // 1. Delete existing chunks for this content
        await this.deleteDocument(documentId);

        // 2. Index new chunks
        await this.indexDocument(documentId, documentName, chunks);
    }

    /**
     * Search for similar chunks using vector similarity
     */
    async search(
        query: string,
        options?: {
            topK?: number;
            documentId?: string;
            minScore?: number;
        }
    ): Promise<SearchResult[]> {
        const topK = options?.topK || 5;

        try {
            // Generate query embedding
            const queryEmbedding = await this.generateEmbedding(query);

            // Build Firestore query
            let firestoreQuery = firestore.collection('document_embeddings');

            // Filter by document if specified
            if (options?.documentId) {
                firestoreQuery = firestoreQuery.where('documentId', '==', options.documentId) as any;
            }

            // Perform vector search
            const vectorQuery = (firestoreQuery as any).findNearest('embedding', queryEmbedding, {
                limit: topK,
                distanceMeasure: 'COSINE'
            });

            const snapshot = await vectorQuery.get();

            // Map results
            const results: SearchResult[] = snapshot.docs.map((doc: any) => {
                const data = doc.data();
                return {
                    text: data.text,
                    documentId: data.documentId,
                    documentName: data.documentName,
                    chunkIndex: data.chunkIndex,
                    metadata: data.metadata,
                    score: data._distance ? 1 - data._distance : undefined
                };
            });

            // Filter by minimum score if specified
            if (options?.minScore) {
                return results.filter(r => (r.score || 0) >= options.minScore!);
            }

            return results;
        } catch (error) {
            console.error('[RAGService] Search failed:', error);
            throw new Error('向量搜尋失敗');
        }
    }

    /**
     * Generate answer using RAG (Retrieval-Augmented Generation)
     */
    async generateWithRAG(query: string, context?: string): Promise<RAGResponse> {
        try {
            // Step 1: Retrieve relevant documents
            const relevantDocs = await this.search(query, { topK: 5 });

            if (relevantDocs.length === 0) {
                return {
                    answer: '抱歉，我在知識庫中找不到相關資訊。',
                    sources: []
                };
            }

            // Step 2: Prepare context
            const contextText = relevantDocs
                .map((doc, i) => `【參考資料 ${i + 1}】\n${doc.text}`)
                .join('\n\n');

            // Step 3: Build prompt
            const prompt = `
你是一位專業的 ESG 與永續發展顧問。請根據以下參考資料回答問題。

${contextText}

${context ? `\n【額外背景資訊】\n${context}\n` : ''}

【問題】
${query}

【回答要求】
1. 基於參考資料回答，不要編造資訊
2. 如果參考資料不足以回答問題，請明確說明
3. 使用專業但易懂的語言
4. 適當引用參考資料的內容

【回答】
`;

            // Step 4: Generate answer
            const model = this.genAI.getGenerativeModel({ model: this.generativeModel });
            const result = await model.generateContent(prompt);
            const answer = result.response.text();

            // Step 5: Prepare sources
            const sources = relevantDocs.map(doc => ({
                documentName: doc.documentName,
                chapter: doc.metadata.chapter,
                topic: doc.metadata.topic,
                text: doc.text.substring(0, 200) + '...'
            }));

            return {
                answer,
                sources
            };
        } catch (error) {
            console.error('[RAGService] RAG generation failed:', error);
            throw new Error('RAG 生成失敗');
        }
    }

    /**
     * Delete all embeddings for a document
     */
    async deleteDocument(documentId: string): Promise<void> {
        const snapshot = await firestore
            .collection('document_embeddings')
            .where('documentId', '==', documentId)
            .get();

        const batch = firestore.batch();
        snapshot.docs.forEach(doc => batch.delete(doc.ref));
        await batch.commit();

        console.log(`[RAGService] Deleted ${snapshot.size} chunks for document: ${documentId}`);
    }

    /**
     * Retrieve full document text by ID
     */
    async retrieveDocument(documentId: string): Promise<string | null> {
        try {
            const snapshot = await firestore
                .collection('document_embeddings')
                .where('documentId', '==', documentId)
                // .orderBy('chunkIndex', 'asc') // Requires index, sorting in memory instead
                .get();

            if (snapshot.empty) {
                return null;
            }

            const docs = snapshot.docs.map(doc => doc.data());
            docs.sort((a, b) => a.chunkIndex - b.chunkIndex);

            const text = docs
                .map(doc => doc.text)
                .join('\n\n');

            return text;
        } catch (error) {
            console.error(`[RAGService] Failed to retrieve document ${documentId}:`, error);
            return null;
        }
    }
}

// Export singleton instance
export const createRAGService = (apiKey: string) => new RAGService(apiKey);
