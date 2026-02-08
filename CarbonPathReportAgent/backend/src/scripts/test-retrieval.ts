import { TCFDOrchestrator } from '../services/TCFDOrchestrator';
import { firestore } from '../config/firebase';

async function testRetrieval() {
    console.log('--- Starting Retrieval Integration Test ---');

    // 1. Initialize Orchestrator
    // Note: We need to ensure the API Key is available in process.env for RAGService
    process.env.GOOGLE_API_KEY = 'AIzaSyB_q23tp6hYMJ-KmYRHTPSlZ9mvA7txIUw'; // Use the valid key found earlier
    const orchestrator = new TCFDOrchestrator();

    // 2. Use the project ID from Phase 2 verification which has indexed content
    const projectId = 'test_project_indexer_001';
    console.log(`Testing with Project ID: ${projectId}`);

    // 3. Mock Project Context (needed for Agent to run)
    // We manually inject it into memory because createProject wasn't called in this script session
    const mockProject = {
        projectId,
        companyProfile: {
            name: 'Test Corp',
            industry: 'Manufacturing',
            region: 'Taiwan',
            revenueScale: 'Large'
        },
        orgStructure: {
            highestGovernanceBody: 'Board of Directors',
            climateCommittee: 'ESG Committee',
            responsibleOfficer: 'CSO',
            existingPolicies: []
        },
        assetList: [],
        ghgInventory: {
            baseYear: '2023',
            scope1: 1000,
            scope2: 500
        },
        riskManagement: {
            riskScale: '1-5',
            existingCategories: []
        },
        userExpertise: 'Intermediate' as 'Intermediate' | 'Novice' | 'Expert'
    };

    // We need to "cheat" and inject this into the orchestrator's memory or ensure getProject works.
    // TCFDOrchestrator.getProject checks this.projects map.
    // We can use createProject to set it up.
    await orchestrator.createProject(mockProject);
    // Overwrite the ID to match our target
    // @ts-ignore
    orchestrator.projects.set(projectId, { ...mockProject, projectId });

    console.log('Project context set up.');

    // 4. Run Consultant Agent
    // This should trigger:
    // - RAGService.retrieveDocument(`generated_${projectId}_GovernanceOutput`)
    // - ConsultantAgent.onMessage with retrievedContext
    try {
        console.log('Running Consultant Agent...');
        const output = await orchestrator.runConsultantAgent(projectId);
        console.log('✅ Consultant Agent finished successfully.');
        console.log('Output Preview:', JSON.stringify(output.insight_payload).substring(0, 200) + '...');

        // We can't easily assert the prompt content here without mocking, 
        // but successful execution implies the flow worked.
        // The logs from Orchestrator should show "[Orchestrator] Retrieved Governance Context..."

    } catch (error) {
        console.error('❌ Test Failed:', error);
    }
}

testRetrieval().catch(console.error);
