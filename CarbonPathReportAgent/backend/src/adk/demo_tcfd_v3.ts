import { Orchestrator } from './services/Orchestrator';
import { MemoryManagerAgent } from './agents/MemoryManagerAgent';
import { GovernanceAgent } from './agents/GovernanceAgent';
import { ConsultantAgent } from './agents/ConsultantAgent';
import { RiskAssetMappingAgent } from './agents/RiskAssetMappingAgent';
import { v4 as uuidv4 } from 'uuid';

async function runDemo() {
    console.log('=== ADK TCFD SYSTEM DEMO V3 (Multi-Agent Flow) ===');

    // 1. Setup Orchestrator
    const orchestrator = new Orchestrator();

    // 2. Register Agents
    const memoryManager = new MemoryManagerAgent();
    const governanceAgent = new GovernanceAgent();
    const consultantAgent = new ConsultantAgent();
    const riskMapper = new RiskAssetMappingAgent();

    await orchestrator.registerAgent(memoryManager);
    await orchestrator.registerAgent(governanceAgent);
    await orchestrator.registerAgent(consultantAgent);
    await orchestrator.registerAgent(riskMapper);

    // 3. Pre-load some data to simulate a partially filled state
    // We provide CompanyProfile so ConsultantAgent can work.
    const initialData = {
        id: uuidv4(),
        type: 'ACTION' as const,
        from: 'USER',
        to: 'MemoryManagerAgent',
        content: {
            action: 'STORE',
            key: 'CompanyProfile',
            value: { industry: 'Semiconductor', region: 'Taiwan' }
        },
        timestamp: Date.now()
    };
    await orchestrator.sendMessage(initialData);

    // 4. Start the Chain: Ask RiskMapper to assess materiality
    // This should trigger a chain reaction:
    // RiskMapper -> Needs RiskLibrary -> Asks Memory -> Not Found
    // RiskMapper -> Triggers ConsultantAgent -> Identify Risks
    // ConsultantAgent -> Asks Memory for Profile -> Found
    // ConsultantAgent -> Generates RiskLibrary -> Stores it
    // ... (In a real async system, RiskMapper would need to subscribe or retry. 
    // For this simple demo, we might need to manually trigger the next step or have the agent listen for 'STORED' events.)

    console.log('\n--- Starting Task: Assess Materiality ---');
    const startMessage = {
        id: uuidv4(),
        type: 'ACTION' as const,
        from: 'ProjectManager',
        to: 'RiskAssetMappingAgent',
        content: { task: 'Assess Materiality' },
        timestamp: Date.now()
    };

    await orchestrator.sendMessage(startMessage);

    // Note: In this simple sync/event prototype, the "Callback" logic isn't fully automated 
    // unless agents listen to Broadcasts or specific replies. 
    // The current BaseAgent implementation primarily replies to direct messages.
    // To see the full flow, we might need to simulate the "User" providing the Scores 
    // after the Consultant generates the Library.
}

runDemo().catch(console.error);
