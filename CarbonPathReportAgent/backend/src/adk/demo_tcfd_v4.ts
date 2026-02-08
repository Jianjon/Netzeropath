import { Orchestrator } from './services/Orchestrator';
import { MemoryManagerAgent } from './agents/MemoryManagerAgent';
import { GovernanceAgent } from './agents/GovernanceAgent';
import { ConsultantAgent } from './agents/ConsultantAgent';
import { RiskAssetMappingAgent } from './agents/RiskAssetMappingAgent';
import { ScenarioAgent } from './agents/ScenarioAgent';
import { MetricsAgent } from './agents/MetricsAgent';
import { RiskManagementAgent } from './agents/RiskManagementAgent';
import { ReportRefinerAgent } from './agents/ReportRefinerAgent';
import { v4 as uuidv4 } from 'uuid';

async function runDemo() {
    console.log('=== ADK TCFD SYSTEM DEMO V4 (Full 7-Step Flow) ===');

    // 1. Setup Orchestrator
    const orchestrator = new Orchestrator();

    // 2. Register All Agents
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
        await orchestrator.registerAgent(agent);
    }

    // 3. Pre-load Data (Simulating User Input)
    // We provide enough data to let the chain run without stopping for user input
    const initialData = [
        { key: 'CompanyProfile', value: { industry: 'Semiconductor', region: 'Taiwan' } },
        { key: 'OrgChart', value: { board: 'Exists' } }, // For Governance
        { key: 'RiskScores', value: { 'Carbon Tax': 25, 'Typhoon': 20 } } // For RiskAssetMapping
    ];

    for (const data of initialData) {
        await orchestrator.sendMessage({
            id: uuidv4(),
            type: 'ACTION',
            from: 'USER',
            to: 'MemoryManagerAgent',
            content: { action: 'STORE', key: data.key, value: data.value },
            timestamp: Date.now()
        });
    }

    // 4. Start the Chain from the End (Pull-based)
    // Asking for the Final Report should trigger the entire dependency chain backwards
    // ReportRefiner -> Needs RiskProcess -> RiskManagement -> Needs Strategies -> Metrics -> Needs Scenarios -> Scenario -> Needs HPR -> RiskMapping -> Needs RiskLib -> Consultant...

    console.log('\n--- Starting Task: Generate Final Report ---');
    const startMessage = {
        id: uuidv4(),
        type: 'ACTION' as const,
        from: 'ProjectManager',
        to: 'ReportRefinerAgent',
        content: { task: 'Generate Final Report' },
        timestamp: Date.now()
    };

    await orchestrator.sendMessage(startMessage);

    // Note: Since our prototype agents currently only reply to the *immediate* sender,
    // the chain reaction relies on the sender (e.g., MemoryManager) replying "Not Found",
    // and then the Agent sending a new ACTION to the upstream Agent.
    // This "Pull" logic is implemented in the onMessage of each agent.
}

runDemo().catch(console.error);
