import { ContentIndexer } from '../services/ContentIndexer';
import { firestore } from '../config/firebase';

async function testContentIndexer() {
    const apiKey = 'AIzaSyB_q23tp6hYMJ-KmYRHTPSlZ9mvA7txIUw';
    const contentIndexer = new ContentIndexer(apiKey);
    const projectId = 'test_project_indexer_001';

    console.log('--- Starting Content Indexer Test ---');

    // 1. Mock Governance Data
    const mockGovernance = {
        insight_payload: {
            board_oversight: 'The Board has ultimate responsibility for climate risk.',
            management_role: 'The CEO leads the Climate Committee.'
        }
    };

    console.log('1. Indexing Governance Output...');
    await contentIndexer.indexGovernance(projectId, mockGovernance);

    // 2. Mock Risk Library Data
    const mockRiskLibrary = {
        insight_payload: {
            risks: [
                {
                    id: 'risk_001',
                    title: 'Carbon Pricing',
                    category: 'Transition',
                    description: 'Increased operating costs due to carbon tax.',
                    timeHorizon: 'Medium-term',
                    valueChainStage: 'Operations'
                }
            ],
            opportunities: [
                {
                    id: 'opp_001',
                    title: 'Energy Efficiency',
                    description: 'Reduce costs by upgrading equipment.',
                    strategyToRealize: 'Invest in LED lighting.'
                }
            ]
        }
    };

    console.log('2. Indexing Risk Library...');
    await contentIndexer.indexRiskLibrary(projectId, mockRiskLibrary);

    // 3. Verify in Firestore
    console.log('3. Verifying Firestore Data...');

    // Check Governance
    const govDocs = await firestore.collection('document_embeddings')
        .where('documentId', '==', `generated_${projectId}_GovernanceOutput`)
        .get();
    console.log(`- Governance Chunks: ${govDocs.size} (Expected: 2)`);

    // Check Risk Library
    const riskDocs = await firestore.collection('document_embeddings')
        .where('documentId', '==', `generated_${projectId}_RiskLibrary`)
        .get();
    console.log(`- Risk Library Chunks: ${riskDocs.size} (Expected: 2)`);

    console.log('--- Test Complete ---');
    process.exit(0);
}

testContentIndexer().catch(console.error);
