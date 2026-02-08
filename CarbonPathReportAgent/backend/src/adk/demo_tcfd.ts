import { Orchestrator } from './services/Orchestrator';
import { ConsultantAgent } from './agents/ConsultantAgent';
import { ProfileManager } from './agents/ProfileManager';
import { RiskExpert } from './agents/RiskExpert';
import { v4 as uuidv4 } from 'uuid';

async function runDemo() {
    console.log('=== ADK TCFD PROTOTYPE ===');

    // 1. Setup Orchestrator
    const orchestrator = new Orchestrator();

    // 2. Register Agents
    const consultant = new ConsultantAgent();
    const profileManager = new ProfileManager();
    const riskExpert = new RiskExpert();

    // Manually set IDs to match what ConsultantAgent expects (or use name lookup if Orchestrator supports it)
    // For this demo, we'll rely on the fact that Orchestrator registers them by ID, 
    // but ConsultantAgent hardcodes 'ProfileManager' and 'RiskExpert' as target names.
    // We need to ensure the Orchestrator can route by Name or we update Agents to use IDs.
    // Let's update the Agents to use the names we passed in constructor as their IDs for simplicity in this demo,
    // OR update Orchestrator to map names to IDs.
    // The Orchestrator implementation I wrote has `this.agents.set(agent.name, agent);`.
    // So routing by name 'ProfileManager' should work!

    await orchestrator.registerAgent(consultant);
    await orchestrator.registerAgent(profileManager);
    await orchestrator.registerAgent(riskExpert);

    // 3. Start the flow
    // Simulate a User clicking "Start TCFD"
    const startMessage = {
        id: uuidv4(),
        type: 'SYSTEM' as const,
        from: 'USER',
        to: 'ConsultantAgent',
        content: 'START_TCFD',
        timestamp: Date.now()
    };

    await orchestrator.sendMessage(startMessage);
}

runDemo().catch(console.error);
