import axios from 'axios';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080') + '/api/documents';

export interface UploadResponse {
    success: boolean;
    documentId: string;
    documentName: string;
    numPages: number;
    chunks: {
        total: number;
        avgSize: number;
        chapters: number;
        topics: number;
    };
    message: string;
}

export interface SearchResult {
    text: string;
    documentId: string;
    documentName: string;
    chunkIndex: number;
    metadata: {
        chunkType: string;
        chapter?: string;
        topic?: string;
    };
    score?: number;
}

export interface RAGResponse {
    success: boolean;
    question: string;
    answer: string;
    sources: Array<{
        documentName: string;
        chapter?: string;
        topic?: string;
        text: string;
    }>;
}

class DocumentService {
    /**
     * Upload PDF document
     */
    async uploadDocument(file: File): Promise<UploadResponse> {
        const formData = new FormData();
        formData.append('file', file);

        const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });

        return response.data;
    }

    /**
     * Search documents using vector similarity
     */
    async searchDocuments(query: string, options?: {
        topK?: number;
        documentId?: string;
        minScore?: number;
    }): Promise<SearchResult[]> {
        const response = await axios.post(`${API_BASE_URL}/search`, {
            query,
            ...options
        });

        return response.data.results;
    }

    /**
     * Query using RAG (Retrieval-Augmented Generation)
     */
    async queryRAG(question: string, context?: string): Promise<RAGResponse> {
        const response = await axios.post(`${API_BASE_URL}/query`, {
            question,
            context
        });

        return response.data;
    }

    /**
     * Delete document
     */
    async deleteDocument(documentId: string): Promise<void> {
        await axios.delete(`${API_BASE_URL}/${documentId}`);
    }
}

export const documentService = new DocumentService();
export default documentService;
