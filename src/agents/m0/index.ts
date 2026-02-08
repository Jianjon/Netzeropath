import { SASBClassifierAgent } from './SASBClassifierAgent';
import { TopicSuggesterAgent } from './TopicSuggesterAgent';
import { ProfileWriterAgent } from './ProfileWriterAgent';
import { ProfileRefinerAgent } from './ProfileRefinerAgent';
import { WebScraperAgent } from './WebScraperAgent';
import { DocumentParserAgent } from './DocumentParserAgent';
import { DataEnrichmentAgent } from './DataEnrichmentAgent';

export * from './SASBClassifierAgent';
export * from './TopicSuggesterAgent';
export * from './ProfileWriterAgent';
export * from './ProfileRefinerAgent';
export * from './WebScraperAgent';
export * from './DocumentParserAgent';
export * from './DataEnrichmentAgent';
export * from './types';

export function createM0Agents(apiKey: string) {
    return {
        sasbClassifier: new SASBClassifierAgent(apiKey),
        topicSuggester: new TopicSuggesterAgent(apiKey),
        profileWriter: new ProfileWriterAgent(apiKey),
        profileRefiner: new ProfileRefinerAgent(apiKey),
        webScraper: new WebScraperAgent(apiKey),
        documentParser: new DocumentParserAgent(apiKey),
        dataEnrichment: new DataEnrichmentAgent(apiKey),
    };
}
