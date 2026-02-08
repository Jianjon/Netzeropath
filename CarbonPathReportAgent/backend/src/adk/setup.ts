import { Orchestrator } from './services/Orchestrator';
import { MemoryManagerAgent } from './agents/MemoryManagerAgent';
import { GovernanceAgent } from './agents/GovernanceAgent';
import { ConsultantAgent } from './agents/ConsultantAgent';
import { RiskAssetMappingAgent } from './agents/RiskAssetMappingAgent';
import { ScenarioAgent } from './agents/ScenarioAgent';
import { MetricsAgent } from './agents/MetricsAgent';
import { RiskManagementAgent } from './agents/RiskManagementAgent';
import { ReportRefinerAgent } from './agents/ReportRefinerAgent';

export const orchestrator = new Orchestrator();

export async function initializeAgents() {
    console.log('[ADK] Initializing Agents...');

    const agents = [
        new MemoryManagerAgent(),
        new GovernanceAgent(),
        new ConsultantAgent(),
        new RiskAssetMappingAgent(),
        new ScenarioAgent(),
        new MetricsAgent(),
        new RiskManagementAgent(),
        new ReportRefinerAgent()
    ];

    for (const agent of agents) {
        try {
            await orchestrator.registerAgent(agent);
        } catch (error) {
            console.error(`[ADK] Failed to register agent ${agent.name}:`, error);
        }
    }

    console.log('[ADK] All Agents Initialized.');
}
