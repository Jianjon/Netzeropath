import { Request, Response } from 'express';
import { pdfProcessor } from '../services/PDFProcessor';
import { semanticChunker } from '../services/SemanticChunker';
import { createRAGService } from '../services/RAGService';

export class DocumentController {
    private ragService: ReturnType<typeof createRAGService>;

    constructor() {
        const apiKey = process.env.GOOGLE_API_KEY;
        if (!apiKey) {
            throw new Error('GOOGLE_API_KEY is not set');
        }
        this.ragService = createRAGService(apiKey);
    }

    /**
     * Upload and process PDF document
     * POST /api/documents/upload
     */
    uploadDocument = async (req: Request, res: Response) => {
        try {
            if (!req.file) {
                return res.status(400).json({ error: 'No file uploaded' });
            }

            const file = req.file;
            const documentName = file.originalname;
            const documentId = `doc_${Date.now()}`;

            console.log(`[DocumentController] Processing document: ${documentName}`);

            // Step 1: Extract text from PDF
            const pdfContent = await pdfProcessor.extractText(file.buffer);
            const cleanedText = pdfProcessor.cleanText(pdfContent.text);

            // Step 2: Perform semantic chunking
            const chunks = semanticChunker.chunk(cleanedText, {
                maxChunkSize: 1000,
                minChunkSize: 100,
                preserveParagraphs: true
            });

            // Step 3: Get statistics
            const stats = semanticChunker.getStatistics(chunks);

            // Step 4: Index chunks (vectorize and store)
            await this.ragService.indexDocument(documentId, documentName, chunks);

            // Step 5: Return result
            res.status(201).json({
                success: true,
                documentId,
                documentName,
                numPages: pdfContent.numPages,
                metadata: pdfContent.metadata,
                chunks: {
                    total: stats.totalChunks,
                    avgSize: stats.avgChunkSize,
                    chapters: stats.chapterCount,
                    topics: stats.topicCount
                },
                message: `成功處理文件，共 ${stats.totalChunks} 個段落`
            });
        } catch (error: any) {
            console.error('[DocumentController] Upload failed:', error);
            res.status(500).json({
                error: 'Document processing failed',
                message: error.message
            });
        }
    };

    /**
     * Search documents using vector similarity
     * POST /api/documents/search
     */
    searchDocuments = async (req: Request, res: Response) => {
        try {
            const { query, topK, documentId, minScore } = req.body;

            if (!query) {
                return res.status(400).json({ error: 'Query is required' });
            }

            const results = await this.ragService.search(query, {
                topK: topK || 5,
                documentId,
                minScore
            });

            res.json({
                success: true,
                query,
                results,
                count: results.length
            });
        } catch (error: any) {
            console.error('[DocumentController] Search failed:', error);
            res.status(500).json({
                error: 'Search failed',
                message: error.message
            });
        }
    };

    /**
     * Query using RAG (Retrieval-Augmented Generation)
     * POST /api/documents/query
     */
    queryRAG = async (req: Request, res: Response) => {
        try {
            const { question, context } = req.body;

            if (!question) {
                return res.status(400).json({ error: 'Question is required' });
            }

            const response = await this.ragService.generateWithRAG(question, context);

            res.json({
                success: true,
                question,
                answer: response.answer,
                sources: response.sources
            });
        } catch (error: any) {
            console.error('[DocumentController] RAG query failed:', error);
            res.status(500).json({
                error: 'RAG query failed',
                message: error.message
            });
        }
    };

    /**
     * Delete document and its embeddings
     * DELETE /api/documents/:documentId
     */
    deleteDocument = async (req: Request, res: Response) => {
        try {
            const { documentId } = req.params;

            await this.ragService.deleteDocument(documentId);

            res.json({
                success: true,
                message: `Document ${documentId} deleted successfully`
            });
        } catch (error: any) {
            console.error('[DocumentController] Delete failed:', error);
            res.status(500).json({
                error: 'Delete failed',
                message: error.message
            });
        }
    };
}
