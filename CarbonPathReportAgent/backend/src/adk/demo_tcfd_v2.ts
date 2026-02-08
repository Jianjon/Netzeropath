import { Orchestrator } from './services/Orchestrator';
import { MemoryManagerAgent } from './agents/MemoryManagerAgent';
import { GovernanceAgent } from './agents/GovernanceAgent';
import { v4 as uuidv4 } from 'uuid';

async function runDemo() {
    console.log('=== ADK TCFD SYSTEM DEMO ===');

    // 1. Setup Orchestrator
    const orchestrator = new Orchestrator();

    // 2. Register Agents
    const memoryManager = new MemoryManagerAgent();
    const governanceAgent = new GovernanceAgent();

    await orchestrator.registerAgent(memoryManager);
    await orchestrator.registerAgent(governanceAgent);

    // 3. Pre-load some data (Simulating User Upload)
    // Let's pretend the user hasn't uploaded Org Chart yet to see the "Ask User" flow
    // Or we can store it to see the "Generate" flow.
    // Let's try the "Missing Data" flow first.

    // 4. Start the flow
    console.log('\n--- Scenario 1: Missing Data ---');
    const startMessage = {
        id: uuidv4(),
        type: 'ACTION' as const,
        from: 'ProjectManager', // Simulated
        to: 'GovernanceAgent',
        content: { task: 'Draft Governance Chapter' },
        timestamp: Date.now()
    };

    await orchestrator.sendMessage(startMessage);

    // 5. Simulate User providing data
    console.log('\n--- Scenario 2: User Provides Data ---');
    // User uploads data -> System stores it in Memory
    const userUploadMsg = {
        id: uuidv4(),
        type: 'ACTION' as const,
        from: 'USER',
        to: 'MemoryManagerAgent',
        content: {
            action: 'STORE',
            key: 'OrgChart',
            value: { companyName: 'TSMC', sustainabilityCommitteeName: 'ESG Committee' }
        },
        timestamp: Date.now()
    };
    await orchestrator.sendMessage(userUploadMsg);

    // 6. Retry the task
    console.log('\n--- Scenario 3: Retry Task with Data ---');
    const retryMessage = {
        id: uuidv4(),
        type: 'ACTION' as const,
        from: 'ProjectManager',
        to: 'GovernanceAgent',
        content: { task: 'Draft Governance Chapter' },
        timestamp: Date.now()
    };
    await orchestrator.sendMessage(retryMessage);
}

runDemo().catch(console.error);
