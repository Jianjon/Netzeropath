/**
 * M1 SASB Sustainability Topics Agents
 * 
 * Refactored into individual files.
 */

import { IndustryBenchmarkAgent } from './IndustryBenchmarkAgent';
import { PeerAnalyzerAgent } from './PeerAnalyzerAgent';
import { TopicIdentifierAgent } from './TopicIdentifierAgent';
import { MaterialityAssessorAgent } from './MaterialityAssessorAgent';
import { MetricDefinerAgent } from './MetricDefinerAgent';
import { DisclosureWriterAgent } from './DisclosureWriterAgent';
import { SASBComplianceAgent } from './SASBComplianceAgent';
import { DataQualityAgent } from './DataQualityAgent';
import { DisclosureRefinerAgent } from './DisclosureRefinerAgent';
import { ExampleProviderAgent } from './ExampleProviderAgent';

// Re-export types
export * from './types';

// Re-export Agent Classes
export { IndustryBenchmarkAgent } from './IndustryBenchmarkAgent';
export { PeerAnalyzerAgent } from './PeerAnalyzerAgent';
export { TopicIdentifierAgent } from './TopicIdentifierAgent';
export { MaterialityAssessorAgent } from './MaterialityAssessorAgent';
export { MetricDefinerAgent } from './MetricDefinerAgent';
export { DisclosureWriterAgent } from './DisclosureWriterAgent';
export { SASBComplianceAgent } from './SASBComplianceAgent';
export { DataQualityAgent } from './DataQualityAgent';
export { DisclosureRefinerAgent } from './DisclosureRefinerAgent';
export { ExampleProviderAgent } from './ExampleProviderAgent';

export const createM1Agents = (apiKey: string) => ({
    industryBenchmark: new IndustryBenchmarkAgent(apiKey),
    peerAnalyzer: new PeerAnalyzerAgent(apiKey),
    topicIdentifier: new TopicIdentifierAgent(apiKey),
    materialityAssessor: new MaterialityAssessorAgent(apiKey),
    metricDefiner: new MetricDefinerAgent(apiKey),
    disclosureWriter: new DisclosureWriterAgent(apiKey),
    sasbCompliance: new SASBComplianceAgent(apiKey),
    dataQuality: new DataQualityAgent(apiKey),
    disclosureRefiner: new DisclosureRefinerAgent(apiKey),
    exampleProvider: new ExampleProviderAgent(apiKey),
});

export default createM1Agents;
