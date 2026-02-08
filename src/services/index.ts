/**
 * Services Exports
 */

export { localStorageService, LocalStorageService } from './LocalStorageService';
export { geminiService } from './GeminiService';
export { knowledgeBaseService } from './KnowledgeBaseService';

export type {
    GenerationOptions,
    StreamCallbacks,
    EmbeddingResult,
} from './GeminiService';

export type {
    SASBSector,
    SASBIndustry,
    SASBTopic,
    SASBMetric,
    Regulation,
    IndustryBenchmark,
    VectorChunk,
} from './KnowledgeBaseService';
