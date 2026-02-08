import { VectorStoreFactory } from './VectorStoreService';

export interface DecisionContext {
    moduleId: string;
    scenario?: string;
    riskType?: string;
    industry: string;
}

export interface UserDecision {
    decision: string;
    rationale: string;
    outcome?: string;
}

export class KnowledgeBaseService {

    /**
     * Capture a high-value user decision, sanitize it, and store it for future learning.
     */
    static async captureLearningResource(
        context: DecisionContext,
        decision: UserDecision
    ): Promise<void> {
        console.log('Capturing learning resource...');

        // 1. Sanitize & Generalize (Agent Step)
        const sanitizedData = await this.sanitizeAndGeneralize(context, decision);

        // 2. Vectorize & Store
        const vectorStore = VectorStoreFactory.getStore();

        await vectorStore.addDocuments([{
            id: Date.now().toString(),
            content: `Context: ${sanitizedData.generalizedContext}\nDecision: ${sanitizedData.generalizedDecision}\nRationale: ${sanitizedData.generalizedRationale}`,
            metadata: {
                type: 'decision_pattern',
                industry: context.industry,
                moduleId: context.moduleId,
                originalRiskType: context.riskType
            }
        }]);

        console.log('Learning resource captured successfully.');
    }

    /**
     * Simulation of the PII Scrubbing & Generalization Agent
     */
    private static async sanitizeAndGeneralize(
        context: DecisionContext,
        decision: UserDecision
    ): Promise<{ generalizedContext: string, generalizedDecision: string, generalizedRationale: string }> {
        // TODO: Call actual LLM here with a prompt like:
        // "Remove all company names, specific locations, and dollar amounts. Generalize the strategy to be applicable to the industry."

        return {
            generalizedContext: `Industry: ${context.industry}, Scenario: ${context.scenario || 'General Risk'}`,
            generalizedDecision: decision.decision, // In real impl, this would be scrubbed
            generalizedRationale: decision.rationale // In real impl, this would be scrubbed
        };
    }

    /**
     * Retrieve relevant learning resources for a given context
     */
    static async getRelevantInsights(query: string, industry: string): Promise<string[]> {
        const vectorStore = VectorStoreFactory.getStore();
        const results = await vectorStore.similaritySearch(query, 3, { industry });
        return results.map(doc => doc.content);
    }
}
