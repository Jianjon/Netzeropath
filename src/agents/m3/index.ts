/**
 * M3 TCFD Climate Disclosure Agents
 */

import { ClimateDataAgent } from './ClimateDataAgent';
import { RiskLibraryAgent } from './RiskLibraryAgent';
import { RegulationTrackerAgent } from './RegulationTrackerAgent';
import { RiskIdentifierAgent } from './RiskIdentifierAgent';
import { OpportunityIdentifierAgent } from './OpportunityIdentifierAgent';
import { ScenarioBuilderAgent } from './ScenarioBuilderAgent';
import { ImpactAssessorAgent } from './ImpactAssessorAgent';
import { StrategyAdvisorAgent } from './StrategyAdvisorAgent';
import { TCFDWriterAgent } from './TCFDWriterAgent';
import { TCFDComplianceAgent } from './TCFDComplianceAgent';
import { ConsistencyReviewerAgent } from './ConsistencyReviewerAgent';
import { TCFDRefinerAgent } from './TCFDRefinerAgent';
import { QualityAssuranceAgent } from './QualityAssuranceAgent';

export * from './types';
export * from './ClimateDataAgent';
export * from './RiskLibraryAgent';
export * from './RegulationTrackerAgent';
export * from './RiskIdentifierAgent';
export * from './OpportunityIdentifierAgent';
export * from './ScenarioBuilderAgent';
export * from './ImpactAssessorAgent';
export * from './StrategyAdvisorAgent';
export * from './TCFDWriterAgent';
export * from './TCFDComplianceAgent';
export * from './ConsistencyReviewerAgent';
export * from './TCFDRefinerAgent';
export * from './QualityAssuranceAgent';

export const createM3Agents = (apiKey: string) => ({
  // Research Layer
  climateData: new ClimateDataAgent(apiKey),
  riskLibrary: new RiskLibraryAgent(apiKey),
  regulationTracker: new RegulationTrackerAgent(apiKey),

  // Generation Layer
  riskIdentifier: new RiskIdentifierAgent(apiKey),
  opportunityIdentifier: new OpportunityIdentifierAgent(apiKey),
  scenarioBuilder: new ScenarioBuilderAgent(apiKey),
  impactAssessor: new ImpactAssessorAgent(apiKey),
  strategyAdvisor: new StrategyAdvisorAgent(apiKey),
  tcfdWriter: new TCFDWriterAgent(apiKey),

  // Review Layer
  tcfdCompliance: new TCFDComplianceAgent(apiKey),
  consistencyReviewer: new ConsistencyReviewerAgent(apiKey),
  tcfdRefiner: new TCFDRefinerAgent(apiKey),
  qualityAssurance: new QualityAssuranceAgent(apiKey),
});

export default createM3Agents;
