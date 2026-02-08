import { Router } from 'express';
import { MaterialityController } from '../controllers/MaterialityController';

const router = Router();
const controller = new MaterialityController();

// Agent Routes
router.post('/agent/trigger', controller.triggerAgent);

// State Persistence Routes
router.post('/state/save', controller.saveState);
router.get('/state/load/:projectId', controller.loadState);

export default router;
