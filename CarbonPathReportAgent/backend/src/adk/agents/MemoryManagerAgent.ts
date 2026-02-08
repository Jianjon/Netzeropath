import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';
import { firestore } from '../../config/firebase';

interface ProjectMemory {
    [key: string]: any;
}

export class MemoryManagerAgent extends BaseAgent {
    private memory: ProjectMemory = {};

    constructor() {
        super(
            'MemoryManagerAgent',
            'Central Data Coordinator',
            'Centralizes data management, ensures consistency, and handles cross-module dependencies.',
            `You are the Memory Manager. 
       Your 5 Core Responsibilities:
       1. Central Storage: Store all structured data (e.g., HPR_JSON, Governance Summary).
       2. Agent Query: Answer data requests from other agents.
       3. Data Alert: Detect incompleteness and flag it.
       4. User Prompt: Guide users to fill missing blocker data.
       5. JSON Conversion: Ensure data is clean and machine-readable for IFRS S2.`
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        // 1. Central Storage (STORE)
        if (message.type === 'ACTION' && message.content.action === 'STORE') {
            const { key, value } = message.content;
            this.log(`[Central Storage] Storing: ${key}`);

            // Update local memory
            this.memory[key] = value;

            // Persist to Firestore
            // We assume the message context or content might contain projectId, 
            // but currently TCFDOrchestrator passes it implicitly via the key or we need to extract it.
            // Ideally, the Orchestrator should pass projectId in the message content.
            // For now, let's try to extract projectId from the key if it follows a pattern, 
            // or rely on the fact that Orchestrator manages the scope.

            // BETTER APPROACH: The Orchestrator calls this agent. 
            // We should look at how Orchestrator calls it. 
            // It calls: storeInMemory(projectId, 'ProjectContext', project)
            // But the message content is { action: 'STORE', key, value }
            // It DOES NOT pass projectId explicitly in the content.

            // To fix this properly without changing Orchestrator too much:
            // We will assume the 'value' object might have 'projectId' if it's ProjectContext.
            // Or we just store it in a generic 'tcfd_memory' collection if we don't have ID.

            // WAIT: The Orchestrator is the one calling. 
            // Let's modify Orchestrator to pass projectId in the content? 
            // No, let's modify MemoryManager to handle it if present, or just log for now.

            // Actually, looking at TCFDOrchestrator.ts:
            // this.storeInMemory(projectId, 'ProjectContext', project)
            // It sends: content: { action: 'STORE', key, value }

            // I will update MemoryManager to try to find projectId in value, 
            // or we need to update Orchestrator to pass it. 
            // Let's update Orchestrator first? No, let's make MemoryManager robust.

            let projectId = value?.projectId;

            if (projectId) {
                try {
                    await firestore.collection('tcfd_projects').doc(projectId).collection('data').doc(key).set({
                        value: value,
                        updatedAt: new Date()
                    });
                    this.log(`[Firestore] Persisted ${key} for project ${projectId}`);
                } catch (err) {
                    console.error(`[Firestore] Failed to persist ${key}:`, err);
                }
            } else {
                this.log(`[Firestore] Skipping persistence: No projectId found in value for key ${key}`);
            }

            return this.createMessage(message.from, 'INFORM', { status: 'STORED', key }, message);
        }

        // 2. Agent Query (RETRIEVE)
        if (message.type === 'QUERY' && message.content.action === 'RETRIEVE') {
            const { key } = message.content;

            // Try local memory first
            let value = this.memory[key];

            // If not found, try Firestore (if we knew the projectId... which we don't easily here)
            // This is a limitation of the current simple protocol.
            // For now, we rely on the fact that Orchestrator loads everything into memory on startup?
            // No, Orchestrator creates new MemoryManager on instantiation.

            // CRITICAL FIX: We need to be able to retrieve from Firestore.
            // But we don't have projectId in the RETRIEVE request from Orchestrator.
            // Orchestrator: getFromMemory(projectId, key) -> content: { action: 'RETRIEVE', key }
            // It DOES NOT pass projectId.

            // I MUST update Orchestrator to pass projectId in STORE and RETRIEVE.
            // But for this file, I will prepare it to handle projectId if passed.

            const projectId = message.content.projectId; // We will add this to Orchestrator later

            if (value === undefined && projectId) {
                try {
                    const doc = await firestore.collection('tcfd_projects').doc(projectId).collection('data').doc(key).get();
                    if (doc.exists) {
                        value = doc.data()?.value;
                        this.memory[key] = value; // Cache it
                    }
                } catch (err) {
                    console.error(`[Firestore] Failed to retrieve ${key}:`, err);
                }
            }

            if (value !== undefined) {
                this.log(`[Agent Query] Serving: ${key}`);
                return this.createMessage(message.from, 'INFORM', { found: true, key, value }, message);
            } else {
                this.log(`[Agent Query] Not Found: ${key}`);
                return this.createMessage(message.from, 'INFORM', { found: false, key }, message);
            }
        }

        // 5. JSON Conversion (Export)
        if (message.type === 'QUERY' && message.content.action === 'EXPORT_JSON') {
            this.log('[JSON Conversion] Exporting clean data for IFRS S2');
            return this.createMessage(message.from, 'INFORM', { data: this.memory }, message);
        }
    }
}
