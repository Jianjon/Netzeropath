/**
 * Gemini AI Service
 * 
 * Centralized service for interacting with Google Gemini API.
 * Provides text generation, embedding, and streaming capabilities.
 */

import { GoogleGenerativeAI, GenerativeModel, Content } from '@google/generative-ai';

// ============================================================================
// Types
// ============================================================================

export interface GenerationOptions {
    temperature?: number;
    maxOutputTokens?: number;
    topP?: number;
    topK?: number;
}

export interface StreamCallbacks {
    onChunk?: (chunk: string) => void;
    onProgress?: (progress: number) => void;
    onComplete?: (fullText: string) => void;
    onError?: (error: Error) => void;
}

export interface EmbeddingResult {
    embedding: number[];
    tokenCount: number;
}

// ============================================================================
// Service
// ============================================================================

export class GeminiService {
    private genAI: GoogleGenerativeAI | null = null;
    private model: GenerativeModel | null = null;
    private embeddingModel: GenerativeModel | null = null;

    private defaultOptions: GenerationOptions = {
        temperature: 0.7,
        maxOutputTokens: 8192,
        topP: 0.95,
    };

    /**
     * Initialize the service with API key
     */
    initialize(apiKey: string): void {
        if (!apiKey) {
            console.warn('Gemini API key not provided');
            return;
        }

        this.genAI = new GoogleGenerativeAI(apiKey);

        // Main text generation model
        this.model = this.genAI.getGenerativeModel({
            model: 'gemini-2.0-flash-exp',
            generationConfig: this.defaultOptions,
        });

        // Embedding model for vector search
        this.embeddingModel = this.genAI.getGenerativeModel({
            model: 'text-embedding-004',
        });
    }

    /**
     * Check if service is initialized
     */
    isInitialized(): boolean {
        return this.genAI !== null && this.model !== null;
    }

    // Mock Mode
    private mockMode = false;

    setMockMode(enabled: boolean) {
        this.mockMode = enabled;
    }

    private getMockResponse(prompt: string): string {
        // SASB Industry Classification
        if (prompt.includes('SASB') && (prompt.includes('產業分類') || prompt.includes('classify') || prompt.includes('industry'))) {
            return JSON.stringify([
                {
                    "rank": 1,
                    "classification": {
                        "sector": { "code": "TC", "name": "Technology & Communications", "nameTW": "科技與通訊" },
                        "industry": { "code": "TC-SC", "name": "Semiconductors", "nameTW": "半導體", "nameEN": "Semiconductors" }
                    },
                    "confidence": { "score": 92, "level": "high" },
                    "reasoning": {
                        "matchingFactors": ["半導體封裝測試設備", "晶圓切割機", "Memory測試治具"],
                        "explanation": "公司主要營收來自半導體設備製造，完全符合 SASB 半導體產業定義。"
                    },
                    "materialTopicsPreview": ["溫室氣體排放", "能源管理", "水資源管理", "廢棄物管理"],
                    "citation": { "type": "mock", "confidence": "high", "sources": [] }
                },
                {
                    "rank": 2,
                    "classification": {
                        "sector": { "code": "RT", "name": "Resource Transformation", "nameTW": "資源轉型" },
                        "industry": { "code": "RT-EE", "name": "Electrical & Electronic Equipment", "nameTW": "電子電氣設備", "nameEN": "Electrical & Electronic Equipment" }
                    },
                    "confidence": { "score": 78, "level": "medium" },
                    "reasoning": {
                        "matchingFactors": ["設備製造", "電子設備"],
                        "explanation": "若公司設備銷售比重高於代工服務，可考慮此分類。"
                    },
                    "materialTopicsPreview": ["產品生命週期管理", "材料採購", "能源管理"],
                    "citation": { "type": "mock", "confidence": "medium", "sources": [] }
                },
                {
                    "rank": 3,
                    "classification": {
                        "sector": { "code": "TC", "name": "Technology & Communications", "nameTW": "科技與通訊" },
                        "industry": { "code": "TC-HW", "name": "Hardware", "nameTW": "硬體", "nameEN": "Hardware" }
                    },
                    "confidence": { "score": 65, "level": "medium" },
                    "reasoning": {
                        "matchingFactors": ["設備製造", "治具"],
                        "explanation": "若公司產品更偏向消費性硬體，可考慮此分類。"
                    },
                    "materialTopicsPreview": ["產品安全", "供應鏈管理", "材料效率"],
                    "citation": { "type": "mock", "confidence": "medium", "sources": [] }
                }
            ]);
        }
        // SASB Material Topics
        if (prompt.includes('SASB') && prompt.includes('重大議題')) {
            return JSON.stringify({
                sasbTopics: [
                    { dimension: "Environment", topics: [{ code: "TC-SI-130a.1", name: "Energy Mgmt", nameTW: "能源管理", relevance: "high" }] }
                ],
                prioritization: [{ topicCode: "TC-SI-130a.1", priority: "high", rationale: "Mock Rationale" }]
            });
        }
        if (prompt.includes('相關的氣候風險')) {
            return JSON.stringify([
                { id: "risk-1", type: "transition", name: "Carbon Pricing", description: "Mock Risk", likelihood: 4, impact: 4 }
            ]);
        }
        if (prompt.includes('"type": "mermaid"') || prompt.includes('Create a visualization')) {
            return JSON.stringify({
                type: "mermaid",
                code: "graph TD\n  A[Board] --> B[Sustainability Committee]\n  B --> C[Working Group]",
                explanation: "Mock Org Chart"
            });
        }
        // Default generic JSON
        return JSON.stringify({
            message: "Mock Response",
            data: [],
            analysis: "This is a simulated AI response."
        });
    }

    /**
     * Generate text with optional system prompt
     */
    async generate(
        prompt: string,
        systemPrompt?: string,
        options?: GenerationOptions
    ): Promise<string> {
        if (this.mockMode) {
            console.log('[GeminiService] Mock Generation for:', prompt.substring(0, 50) + '...');
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate latency
            return this.getMockResponse(prompt);
        }

        if (!this.model) {
            throw new Error('Gemini service not initialized. Call initialize() first.');
        }

        const contents: Content[] = [];

        if (systemPrompt) {
            contents.push({
                role: 'user',
                parts: [{ text: systemPrompt }],
            });
            contents.push({
                role: 'model',
                parts: [{ text: '我了解我的角色和任務。請提供具體需求。' }],
            });
        }

        contents.push({
            role: 'user',
            parts: [{ text: prompt }],
        });

        const result = await this.model.generateContent({
            contents,
            generationConfig: { ...this.defaultOptions, ...options },
        });

        return result.response.text();
    }


    /**
     * Generate text with streaming response
     */
    async generateStream(
        prompt: string,
        systemPrompt?: string,
        callbacks?: StreamCallbacks,
        options?: GenerationOptions
    ): Promise<string> {
        if (!this.model) {
            throw new Error('Gemini service not initialized. Call initialize() first.');
        }

        const contents: Content[] = [];

        if (systemPrompt) {
            contents.push({
                role: 'user',
                parts: [{ text: systemPrompt }],
            });
            contents.push({
                role: 'model',
                parts: [{ text: '我了解我的角色和任務。請提供具體需求。' }],
            });
        }

        contents.push({
            role: 'user',
            parts: [{ text: prompt }],
        });

        try {
            const result = await this.model.generateContentStream({
                contents,
                generationConfig: { ...this.defaultOptions, ...options },
            });

            let fullText = '';
            let chunkCount = 0;

            for await (const chunk of result.stream) {
                const chunkText = chunk.text();
                fullText += chunkText;
                chunkCount++;

                callbacks?.onChunk?.(chunkText);
                callbacks?.onProgress?.(Math.min(chunkCount * 10, 90));
            }

            callbacks?.onProgress?.(100);
            callbacks?.onComplete?.(fullText);

            return fullText;
        } catch (error) {
            const err = error instanceof Error ? error : new Error(String(error));
            callbacks?.onError?.(err);
            throw err;
        }
    }

    /**
     * Generate JSON output with schema validation
     */
    async generateJSON<T>(
        prompt: string,
        systemPrompt?: string,
        options?: GenerationOptions
    ): Promise<T> {
        const jsonPrompt = `${prompt}

請嚴格以 JSON 格式回覆，不要包含任何其他文字或 Markdown 格式。`;

        const response = await this.generate(jsonPrompt, systemPrompt, options);

        // Clean up response - remove markdown code blocks if present
        let cleaned = response.trim();
        if (cleaned.startsWith('```json')) {
            cleaned = cleaned.slice(7);
        } else if (cleaned.startsWith('```')) {
            cleaned = cleaned.slice(3);
        }
        if (cleaned.endsWith('```')) {
            cleaned = cleaned.slice(0, -3);
        }
        cleaned = cleaned.trim();

        try {
            return JSON.parse(cleaned) as T;
        } catch {
            console.error('Failed to parse JSON response:', cleaned);
            throw new Error('AI returned invalid JSON format');
        }
    }

    /**
     * Generate embeddings for text (for vector search)
     */
    async embed(text: string): Promise<EmbeddingResult> {
        if (!this.embeddingModel) {
            throw new Error('Gemini service not initialized. Call initialize() first.');
        }

        const result = await this.embeddingModel.embedContent(text);

        return {
            embedding: result.embedding.values,
            tokenCount: text.split(/\s+/).length, // Approximate
        };
    }

    /**
     * Batch embed multiple texts
     */
    async embedBatch(texts: string[]): Promise<EmbeddingResult[]> {
        return Promise.all(texts.map((text) => this.embed(text)));
    }

    /**
     * Calculate cosine similarity between two embeddings
     */
    cosineSimilarity(a: number[], b: number[]): number {
        if (a.length !== b.length) {
            throw new Error('Embeddings must have same length');
        }

        let dotProduct = 0;
        let normA = 0;
        let normB = 0;

        for (let i = 0; i < a.length; i++) {
            dotProduct += a[i] * b[i];
            normA += a[i] * a[i];
            normB += b[i] * b[i];
        }

        return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
    }
}

// Singleton instance
export const geminiService = new GeminiService();
export default geminiService;
