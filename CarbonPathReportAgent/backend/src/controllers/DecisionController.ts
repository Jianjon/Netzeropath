import { Request, Response } from 'express';
import { decisionLogger } from '../services/DecisionLogger';

export class DecisionController {
    /**
     * Log a user decision
     * POST /api/decisions
     */
    logDecision = async (req: Request, res: Response) => {
        try {
            const decision = req.body;

            if (!decision.projectId || !decision.decisionType) {
                return res.status(400).json({ error: 'Missing required fields' });
            }

            const id = await decisionLogger.logDecision(decision);

            res.status(201).json({
                success: true,
                id,
                message: 'Decision logged successfully'
            });
        } catch (error: any) {
            console.error('[DecisionController] Log failed:', error);
            res.status(500).json({
                error: 'Failed to log decision',
                message: error.message
            });
        }
    };

    /**
     * Get decisions for a project
     * GET /api/decisions/:projectId
     */
    getDecisions = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const { module } = req.query;

            const decisions = await decisionLogger.getDecisions(
                projectId,
                module as string
            );

            res.json({
                success: true,
                count: decisions.length,
                decisions
            });
        } catch (error: any) {
            console.error('[DecisionController] Get failed:', error);
            res.status(500).json({
                error: 'Failed to get decisions',
                message: error.message
            });
        }
    };
}
