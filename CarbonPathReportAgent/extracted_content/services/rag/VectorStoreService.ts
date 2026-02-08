export interface VectorDocument {
    id: string;
    content: string;
    metadata: Record<string, any>;
    vector?: number[];
}

export interface IVectorStore {
    addDocuments(documents: VectorDocument[]): Promise<void>;
    similaritySearch(query: string, k?: number, filter?: Record<string, any>): Promise<VectorDocument[]>;
}

// Mock implementation for now
export class MockVectorStore implements IVectorStore {
    private documents: VectorDocument[] = [];

    async addDocuments(documents: VectorDocument[]): Promise<void> {
        console.log('Adding documents to vector store:', documents.length);
        this.documents.push(...documents);
    }

    async similaritySearch(query: string, k: number = 3, filter?: Record<string, any>): Promise<VectorDocument[]> {
        console.log('Searching vector store for:', query);
        // Simple keyword match for mock
        return this.documents
            .filter(doc => doc.content.toLowerCase().includes(query.toLowerCase()))
            .slice(0, k);
    }
}

export class VectorStoreFactory {
    private static instance: IVectorStore;

    static getStore(): IVectorStore {
        if (!this.instance) {
            this.instance = new MockVectorStore();
        }
        return this.instance;
    }
}
