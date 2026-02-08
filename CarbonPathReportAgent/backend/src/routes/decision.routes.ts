import { Router } from 'express';
import { DecisionController } from '../controllers/DecisionController';

const router = Router();
const decisionController = new DecisionController();

router.post('/', decisionController.logDecision);
router.get('/:projectId', decisionController.getDecisions);

export default router;
