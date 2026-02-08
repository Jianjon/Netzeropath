import { S2GovernanceAgent } from './S2GovernanceAgent';
import { S2StrategyAgent } from './S2StrategyAgent';
import { S2RiskManagementAgent } from './S2RiskManagementAgent';
import { S2MetricsAgent } from './S2MetricsAgent';
import { S2TargetsAgent } from './S2TargetsAgent';
import { GHGCalculatorAgent } from './GHGCalculatorAgent';
import { Scope3AnalyzerAgent } from './Scope3AnalyzerAgent';
import { TransitionPlanAgent } from './TransitionPlanAgent';
import { CarbonPricingAgent } from './CarbonPricingAgent';
import { S2ComplianceAgent } from './S2ComplianceAgent';
import { S2IntegrationAgent } from './S2IntegrationAgent';
import { S2ReportWriterAgent } from './S2ReportWriterAgent';
import { FinancialImpactAgent } from './FinancialImpactAgent';
import { FinancialDataCollectorAgent } from './FinancialDataCollectorAgent';
import { ClimateOppValuationAgent } from './ClimateOppValuationAgent';
import { CarbonCreditAgent } from './CarbonCreditAgent';

export * from './types';
export * from './S2GovernanceAgent';
export * from './S2StrategyAgent';
export * from './S2RiskManagementAgent';
export * from './S2MetricsAgent';
export * from './S2TargetsAgent';
export * from './GHGCalculatorAgent';
export * from './Scope3AnalyzerAgent';
export * from './TransitionPlanAgent';
export * from './CarbonPricingAgent';
export * from './S2ComplianceAgent';
export * from './S2IntegrationAgent';
export * from './S2ReportWriterAgent';

export const createM4Agents = (apiKey: string) => ({
    // Core Disclosure Agents
    s2Governance: new S2GovernanceAgent(apiKey),
    s2Strategy: new S2StrategyAgent(apiKey),
    s2RiskManagement: new S2RiskManagementAgent(apiKey),
    s2Metrics: new S2MetricsAgent(apiKey),
    s2Targets: new S2TargetsAgent(apiKey),

    // Specialized Agents
    ghgCalculator: new GHGCalculatorAgent(apiKey),
    scope3Analyzer: new Scope3AnalyzerAgent(apiKey),
    transitionPlan: new TransitionPlanAgent(apiKey),
    carbonPricing: new CarbonPricingAgent(apiKey),
    financialImpact: new FinancialImpactAgent(apiKey),
    financialDataCollector: new FinancialDataCollectorAgent(),
    climateOppValuation: new ClimateOppValuationAgent(),
    carbonCredit: new CarbonCreditAgent(),

    // Integration & Quality
    s2Compliance: new S2ComplianceAgent(apiKey),
    s2Integration: new S2IntegrationAgent(apiKey),
    s2ReportWriter: new S2ReportWriterAgent(apiKey),
});

export default createM4Agents;
