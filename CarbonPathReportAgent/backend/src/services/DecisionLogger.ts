import { firestore } from '../config/firebase';

export interface DecisionRecord {
    projectId: string;
    module: 'tcfd' | 'esg' | 'carbon';
    step: string;
    decisionType: 'accept_risk' | 'reject_risk' | 'strategy_selection' | 'target_setting';
    content: {
        riskId?: string;
        riskTitle?: string;
        category?: string;
        aiReasoning?: string;
        userReasoning?: string;
        [key: string]: any;
    };
    timestamp: number;
    userId?: string;
}

export class DecisionLogger {
    private collectionName = 'user_decisions';

    /**
     * Log a user decision
     */
    async logDecision(decision: DecisionRecord): Promise<string> {
        try {
            const docRef = await firestore.collection(this.collectionName).add({
                ...decision,
                createdAt: new Date()
            });

            console.log(`[DecisionLogger] Logged decision: ${decision.decisionType} for project ${decision.projectId}`);
            return docRef.id;
        } catch (error) {
            console.error('[DecisionLogger] Failed to log decision:', error);
            throw new Error('Failed to log decision');
        }
    }

    /**
     * Get decisions for a project
     */
    async getDecisions(projectId: string, module?: string): Promise<DecisionRecord[]> {
        try {
            let query = firestore.collection(this.collectionName)
                .where('projectId', '==', projectId);

            if (module) {
                query = query.where('module', '==', module);
            }

            const snapshot = await query.orderBy('createdAt', 'desc').get();

            return snapshot.docs.map(doc => doc.data() as DecisionRecord);
        } catch (error) {
            console.error('[DecisionLogger] Failed to get decisions:', error);
            throw new Error('Failed to get decisions');
        }
    }
}

export const decisionLogger = new DecisionLogger();
