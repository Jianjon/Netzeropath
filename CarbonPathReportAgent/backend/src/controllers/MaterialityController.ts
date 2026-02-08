import { Request, Response } from 'express';
import { firestore } from '../config/firebase';
import { IndustryAnalystAgent } from '../adk/agents/Materiality/IndustryAnalystAgent';
import { StakeholderAgent } from '../adk/agents/Materiality/StakeholderAgent';
import { ImpactAnalyzerAgent } from '../adk/agents/Materiality/ImpactAnalyzerAgent';
import { DoubleMaterialityAgent } from '../adk/agents/Materiality/DoubleMaterialityAgent';
import { GovernanceAgent } from '../adk/agents/Materiality/GovernanceAgent';
import { ReportRefinerAgent } from '../adk/agents/Materiality/ReportRefinerAgent';
import { AgentMessage } from '../adk/core/types';
import { v4 as uuidv4 } from 'uuid';

import { createRAGService } from '../services/RAGService';

export class MaterialityController {
    private collectionName = 'materiality_states';
    private ragService = createRAGService(process.env.GOOGLE_API_KEY || '');

    // Agent Factory
    private getAgent(agentName: string) {
        switch (agentName) {
            case 'IndustryAnalystAgent': return new IndustryAnalystAgent(this.ragService);
            case 'StakeholderAgent': return new StakeholderAgent();
            case 'ImpactAnalyzerAgent': return new ImpactAnalyzerAgent();
            case 'DoubleMaterialityAgent': return new DoubleMaterialityAgent();
            case 'GovernanceAgent': return new GovernanceAgent();
            case 'ReportRefinerAgent': return new ReportRefinerAgent();
            default: throw new Error(`Unknown agent: ${agentName}`);
        }
    }

    // Trigger Agent
    public triggerAgent = async (req: Request, res: Response) => {
        try {
            const { agentName, task, payload, projectId } = req.body;

            if (!agentName || !task) {
                return res.status(400).json({ error: 'Agent name and task are required' });
            }

            console.log(`[MaterialityController] Triggering ${agentName} for task: ${task}`);

            const agent = this.getAgent(agentName);

            // Construct AgentMessage
            const message: AgentMessage = {
                id: uuidv4(),
                type: 'ACTION',
                from: 'user',
                to: agentName,
                content: {
                    task,
                    ...payload
                },
                timestamp: Date.now(),
                context: {
                    taskId: uuidv4()
                }
            };

            const response = await agent.onMessage(message);

            res.status(200).json(response);

        } catch (error: any) {
            console.error('[MaterialityController] Error triggering agent:', error);
            res.status(500).json({ error: error.message || 'Internal Server Error' });
        }
    };

    // Save State
    public saveState = async (req: Request, res: Response) => {
        try {
            const { projectId, state } = req.body;

            if (!projectId || !state) {
                return res.status(400).json({ error: 'Project ID and state are required' });
            }

            await firestore.collection(this.collectionName).doc(projectId).set({
                ...state,
                updatedAt: new Date()
            }, { merge: true });

            res.status(200).json({ message: 'State saved successfully' });

        } catch (error: any) {
            console.error('[MaterialityController] Error saving state:', error);
            res.status(500).json({ error: error.message || 'Internal Server Error' });
        }
    };

    // Load State
    public loadState = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;

            if (!projectId) {
                return res.status(400).json({ error: 'Project ID is required' });
            }

            const doc = await firestore.collection(this.collectionName).doc(projectId).get();

            if (!doc.exists) {
                return res.status(404).json({ error: 'State not found' });
            }

            res.status(200).json(doc.data());

        } catch (error: any) {
            console.error('[MaterialityController] Error loading state:', error);
            res.status(500).json({ error: error.message || 'Internal Server Error' });
        }
    };
}
