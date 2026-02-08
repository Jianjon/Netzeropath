
import { AIService } from './backend/src/services/aiService';
import { GeminiService } from './extracted_content/services/geminiService';
import { TCFDAgentService } from './extracted_content/services/TCFDAgentService';
import { LLMService } from './backend/src/adk/services/LLMService';
import { IFRSS2AgentService } from './extracted_content/services/IFRSS2AgentService';
import { AIWebsiteAnalyzer } from './extracted_content/services/AIWebsiteAnalyzer';

// Mock env for AIWebsiteAnalyzer if needed, or we rely on it failing if key is missing
// But AIWebsiteAnalyzer uses import.meta.env which might not work in node environment easily without setup
// We will try to patch it or just test what we can. 
// Actually AIWebsiteAnalyzer instantiates genAI at top level with import.meta.env. 
// This might cause issues in this test script. We might need to skip it or mock it.
// Let's try to test LLMService and IFRSS2AgentService first.

const TEST_KEY = 'AIzaSyB_q23tp6hYMJ-KmYRHTPSlZ9mvA7txIUw';

async function testAIService() {
    console.log('\n--- Testing AIService ---');
    try {
        const service = new AIService(TEST_KEY);
        const result = await service.calculateFinancialImpact(
            "Flood risk",
            { dynamicData: { revenue: 1000 } },
            "Manufacturing"
        );
        console.log('✅ AIService.calculateFinancialImpact: Success');
    } catch (error: any) {
        console.error('❌ AIService Failed:', error.message);
    }
}

async function testGeminiService() {
    console.log('\n--- Testing GeminiService ---');
    try {
        const service = new GeminiService(TEST_KEY);
        const profile = {
            industry: 'Tech',
            revenue: '1B',
            regions: ['US'],
            valueChain: ['Supply Chain']
        };
        const risks = await service.generateRiskAssessment(profile);
        console.log(`✅ GeminiService.generateRiskAssessment: Success (${risks.length} items)`);
    } catch (error: any) {
        console.error('❌ GeminiService Failed:', error.message);
    }
}

async function testTCFDAgentService() {
    console.log('\n--- Testing TCFDAgentService ---');
    try {
        const service = new TCFDAgentService(TEST_KEY);
        const profile = {
            industry: 'Tech',
            revenue: '1B',
            regions: ['US'],
            valueChain: ['Supply Chain']
        };
        const analysis = await service.coreAgent.analyzeRiskSources(profile);
        console.log('✅ TCFDAgentService.analyzeRiskSources: Success');
    } catch (error: any) {
        console.error('❌ TCFDAgentService Failed:', error.message);
    }
}

async function testLLMService() {
    console.log('\n--- Testing LLMService ---');
    try {
        const service = new LLMService(TEST_KEY);
        const response = await service.generateResponse("You are a helper.", "Hi");
        console.log('✅ LLMService.generateResponse: Success');
    } catch (error: any) {
        console.error('❌ LLMService Failed:', error.message);
    }
}

async function testIFRSS2AgentService() {
    console.log('\n--- Testing IFRSS2AgentService ---');
    try {
        const service = new IFRSS2AgentService(TEST_KEY);
        // Test a method that uses Gemini directly, not Cloud Function
        const strategy = {
            strategyName: "Test Strategy",
            oneTimeCost: 100,
            annualCost: 10,
            effectiveness: 50,
            rationale: "Test"
        };
        const result = await service.strategyCostAgent.validateStrategy(strategy, "Flood", "Tech");
        console.log('✅ IFRSS2AgentService.strategyCostAgent.validateStrategy: Success');
    } catch (error: any) {
        console.error('❌ IFRSS2AgentService Failed:', error.message);
    }
}

import { generateInitialSurvey } from './extracted_content/components/AIConsultant/services/geminiService';

async function testAIConsultant() {
    console.log('\n--- Testing AIConsultant Service ---');
    try {
        const profile = {
            topic: 'ISO 14064-1',
            role: 'Manager',
            experience: 'Beginner',
            goal: 'Learn basics',
            depth: 'basic'
        };
        // Note: generateInitialSurvey uses the internal key we just hardcoded/fallback-ed
        const questions = await generateInitialSurvey(profile);
        console.log(`✅ AIConsultant.generateInitialSurvey: Success (${questions.length} questions)`);
    } catch (error: any) {
        console.error('❌ AIConsultant Failed:', error.message);
    }
}

async function run() {
    await testAIService();
    await testGeminiService();
    await testTCFDAgentService();
    await testLLMService();
    await testIFRSS2AgentService();
    await testAIConsultant();
}

run();
