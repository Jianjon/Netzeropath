import { S1GeneralRequirementsAgent } from './S1GeneralRequirementsAgent';
import { S1MaterialityAgent } from './S1MaterialityAgent';
import { S1GovernanceAgent } from './S1GovernanceAgent';
import { S1StrategyAgent } from './S1StrategyAgent';
import { S1RiskManagementAgent } from './S1RiskManagementAgent';
import { S1MetricsAgent } from './S1MetricsAgent';
import { S1TargetsAgent } from './S1TargetsAgent';
import { S1ComplianceAgent } from './S1ComplianceAgent';
import { S1ReportWriterAgent } from './S1ReportWriterAgent';

export * from './types';
export * from './S1GeneralRequirementsAgent';
export * from './S1MaterialityAgent';
export * from './S1GovernanceAgent';
export * from './S1StrategyAgent';
export * from './S1RiskManagementAgent';
export * from './S1MetricsAgent';
export * from './S1TargetsAgent';
export * from './S1ComplianceAgent';
export * from './S1ReportWriterAgent';

export const createM2Agents = (apiKey: string) => ({
  s1GeneralRequirements: new S1GeneralRequirementsAgent(apiKey),
  s1Materiality: new S1MaterialityAgent(apiKey),
  s1Governance: new S1GovernanceAgent(apiKey),
  s1Strategy: new S1StrategyAgent(apiKey),
  s1RiskManagement: new S1RiskManagementAgent(apiKey),
  s1Metrics: new S1MetricsAgent(apiKey),
  s1Targets: new S1TargetsAgent(apiKey),
  s1Compliance: new S1ComplianceAgent(apiKey),
  s1ReportWriter: new S1ReportWriterAgent(apiKey),
});

export default createM2Agents;
