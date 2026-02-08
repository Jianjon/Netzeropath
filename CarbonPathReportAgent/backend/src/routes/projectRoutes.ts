import { Router } from 'express';
import { ProjectController } from '../controllers/ProjectController';

const router = Router();
const controller = new ProjectController();

router.get('/:projectId', controller.getProject);
router.post('/', controller.createProject);
router.put('/:projectId', controller.updateProject);

export default router;
