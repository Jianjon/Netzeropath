import { Router, Request, Response } from 'express';
import { TCFDController } from '../controllers/TCFDController';

const router = Router();
const tcfdController = new TCFDController();

// Project CRUD
router.post('/projects', tcfdController.createProject);
router.get('/projects/:projectId', tcfdController.getProject);
router.patch('/projects/:projectId', tcfdController.updateProject);

// Governance (Step 1)
router.post('/projects/:projectId/governance/generate', tcfdController.generateGovernance);
router.get('/projects/:projectId/governance', tcfdController.getGovernance);

// Risk Library (Step 2)
router.post('/projects/:projectId/risks/generate', tcfdController.generateRiskLibrary);
router.get('/projects/:projectId/risks', tcfdController.getRiskLibrary);

// Materiality Assessment (Step 3)
router.post('/projects/:projectId/materiality/generate', tcfdController.assessMateriality);
router.get('/projects/:projectId/materiality', tcfdController.getMateriality);

// Scenario Analysis (Step 4)
router.post('/projects/:projectId/scenarios/generate', tcfdController.runScenarios);
router.get('/projects/:projectId/scenarios', tcfdController.getScenarios);

// Metrics & Targets (Step 5)
router.post('/projects/:projectId/metrics/generate', tcfdController.generateMetrics);
router.get('/projects/:projectId/metrics', tcfdController.getMetrics);

// Risk Management Process (Step 6)
router.post('/projects/:projectId/risk-process/generate', tcfdController.defineRiskProcess);
router.get('/projects/:projectId/risk-process', tcfdController.getRiskProcess);

// Final// Report Refiner Agent
router.post('/projects/:projectId/agents/report-refiner', tcfdController.generateReport);
router.get('/projects/:projectId/agents/report-refiner', tcfdController.getReport);

// Chat History
router.get('/projects/:projectId/chat', tcfdController.getChatHistory);
router.post('/projects/:projectId/chat', tcfdController.saveChatMessage);

// Get All Outputs
router.get('/projects/:projectId/outputs', tcfdController.getAllOutputs);

export default router;
