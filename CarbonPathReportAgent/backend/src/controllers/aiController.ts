import { Request, Response } from 'express';
import { AIService } from '../services/aiService';

// Initialize AI Service
// In production, PROJECT_ID should come from env vars
const aiService = new AIService(process.env.GOOGLE_CLOUD_PROJECT_ID || 'your-project-id');

export const calculateImpact = async (req: Request, res: Response) => {
    try {
        const { riskText, assetData, industry } = req.body;
        const result = await aiService.calculateFinancialImpact(riskText, assetData, industry);
        res.json(result);
    } catch (error: any) {
        console.error('Error in calculateImpact:', error);
        res.status(500).json({ error: error.message });
    }
};

export const suggestStrategyCosts = async (req: Request, res: Response) => {
    try {
        const { riskOrOpportunity, industry } = req.body;
        const result = await aiService.suggestStrategyCosts(riskOrOpportunity, industry);
        res.json(result);
    } catch (error: any) {
        console.error('Error in suggestStrategyCosts:', error);
        res.status(500).json({ error: error.message });
    }
};

export const analyzeValueChain = async (req: Request, res: Response) => {
    try {
        const { industry, risks, opportunities } = req.body;
        const result = await aiService.analyzeValueChain(industry, risks, opportunities);
        res.json(result);
    } catch (error: any) {
        console.error('Error in analyzeValueChain:', error);
        res.status(500).json({ error: error.message });
    }
};

export const generateReport = async (req: Request, res: Response) => {
    try {
        const { data } = req.body;
        const result = await aiService.generateReport(data);
        res.json({ report: result });
    } catch (error: any) {
        console.error('Error in generateReport:', error);
        res.status(500).json({ error: error.message });
    }
};

export const validateFinancialAdjustments = async (req: Request, res: Response) => {
    try {
        const { originalData, newData, riskText } = req.body;
        const result = await aiService.validateFinancialAdjustments(originalData, newData, riskText);
        res.json(result);
    } catch (error: any) {
        console.error('Error in validateFinancialAdjustments:', error);
        res.status(500).json({ error: error.message });
    }
};

export const analyzeFinancialDataRequirements = async (req: Request, res: Response) => {
    try {
        const { assetName, assetType, industry, affectedRisks } = req.body;
        const result = await aiService.analyzeFinancialDataRequirements(assetName, assetType, industry, affectedRisks);
        res.json(result);
    } catch (error: any) {
        console.error('Error in analyzeFinancialDataRequirements:', error);
        res.status(500).json({ error: error.message });
    }
};

export const validateStrategy = async (req: Request, res: Response) => {
    try {
        const { strategy, riskText, industry } = req.body;
        const result = await aiService.validateStrategy(strategy, riskText, industry);
        res.json(result);
    } catch (error: any) {
        console.error('Error in validateStrategy:', error);
        res.status(500).json({ error: error.message });
    }
};

export const validateValueChainAdjustments = async (req: Request, res: Response) => {
    try {
        const { impactData, type, industry } = req.body;
        const result = await aiService.validateValueChainAdjustments(impactData, type, industry);
        res.json(result);
    } catch (error: any) {
        console.error('Error in validateValueChainAdjustments:', error);
        res.status(500).json({ error: error.message });
    }
};
