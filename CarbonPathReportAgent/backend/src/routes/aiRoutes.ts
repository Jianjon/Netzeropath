import { Router } from 'express';
import * as aiController from '../controllers/aiController';

const router = Router();

router.post('/impact', aiController.calculateImpact);
router.post('/strategy', aiController.suggestStrategyCosts);
router.post('/value-chain', aiController.analyzeValueChain);
router.post('/report', aiController.generateReport);
router.post('/validate-financial', aiController.validateFinancialAdjustments);
router.post('/analyze-requirements', aiController.analyzeFinancialDataRequirements);
router.post('/validate-strategy', aiController.validateStrategy);
router.post('/validate-value-chain', aiController.validateValueChainAdjustments);

export default router;
