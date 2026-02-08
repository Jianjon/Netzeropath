import { auditLogger, ComplianceAgent } from '../modules/audit';

async function testAuditTrail() {
    console.log('Starting Audit Trail Verification...');
    const complianceAgent = new ComplianceAgent('test-key', auditLogger);

    // 1. Simulate: GHG Calculation (AI) - Missing Evidence
    console.log('--- Action 1: AI calculates Scope 1 emissions (no evidence) ---');
    auditLogger.log(
        { id: 'ghg-agent', type: 'agent', role: 'calculator' },
        'calculation',
        { fieldId: 'scope1_emissions', module: 'ifrs-s2' },
        { newValue: 5000 },
        undefined // Missing evidence
    );

    // 2. Simulate: User Uploads Evidence
    console.log('--- Action 2: User uploads electricity bills ---');
    auditLogger.log(
        { id: 'user-1', type: 'user', role: 'manager' },
        'data_ingest',
        { fieldId: 'scope2_emissions', module: 'ifrs-s2' },
        { newValue: 2500 },
        { sourceDocId: 'doc-invoice-2024.pdf' }
    );

    // 3. Simulate: Review
    console.log('--- Verifying Compliance... ---');
    const result = await complianceAgent.verifyCompliance(['scope1_emissions', 'scope2_emissions']);

    console.log('Compliance Status:', result.assuranceReadiness);
    console.log('Missing Evidence:', result.missingEvidence);
    console.log('Unapproved Items:', result.unapprovedItems);

    if (result.missingEvidence.some(e => e.includes('scope1_emissions'))) {
        console.log('✅ Correctly identified missing evidence for Scope 1');
    }

    if (result.assuranceReadiness === 'limited' || result.assuranceReadiness === 'none') {
        console.log('✅ Assurance Readiness correctly downgraded due to gaps');
    }
}

testAuditTrail();
