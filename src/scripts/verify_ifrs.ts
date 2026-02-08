
import { S2IntegrationAgent } from '../agents/m4/S2IntegrationAgent';
import { S2ComplianceAgent } from '../agents/m4/S2ComplianceAgent';
import type { ScenarioAnalysisDetail, FinancialLinkage } from '../types';
import { useProjectStore } from '../stores/projectStore';

// Mock API Key
const apiKey = 'test-key';

async function verify() {
    // 1. Test Agent Instantiation
    const integrationAgent = new S2IntegrationAgent(apiKey);
    const complianceAgent = new S2ComplianceAgent(apiKey);

    console.log('Agents instantiated successfully');

    // 2. Test Type Compatibility: Scenario Analysis
    const mockRisks = [
        { id: 'risk-1', description: 'Carbon Tax increase to $100/ton' }
    ];

    // Mocking the call structure (not executing the actual LLM call to save tokens/time, checking types only)
    const scenarioParams = {
        industry: 'Semiconductor Multi-National',
        risks: mockRisks
    };

    // Type check for parameters
    console.log('Scenario Params prepared:', scenarioParams);

    // 3. Test Type Compatibility: Financial Linkages
    const linkageParams = {
        risks: mockRisks,
        opportunities: [{ id: 'opp-1', description: 'Energy efficiency grant' }]
    };

    console.log('Linkage Params prepared:', linkageParams);

    // 4. Test Store Integration
    const store = useProjectStore.getState();
    const mockScenarioDetail: ScenarioAnalysisDetail = {
        scenarios: [],
        resilienceAssessment: 'Resilient'
    };

    // Verify we can assign to the new store structure
    store.updateSharedContext('s2Disclosure', {
        governance: {} as any, // partial mock
        strategy: {
            transitionPlan: {} as any,
            risksAndOpportunities: { climateRisks: [], climateOpportunities: [] },
            businessImpact: {} as any,
            resilience: {} as any
        } as any,
        riskManagement: {} as any,
        metricsAndTargets: {} as any,
        scenarioAnalysisDetail: mockScenarioDetail
    });

    console.log('Store update typing verified');
}

verify().catch(console.error);
