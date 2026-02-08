import { XBRLTaggerAgent } from '../modules/xbrl/XBRLTaggerAgent';

const mockS2Content = {
    metrics: {
        ghgEmissions: {
            scope1: 5000,
            scope2: 2500,
            unit: 'tCO2e'
        }
    },
    strategy: {
        climateRisks: [
            { id: 'R1', description: 'Extreme weather impacting ops', financialImpact: 'High' }
        ]
    }
};

async function testXBRL() {
    console.log('Starting XBRL Tagging Test...');
    const agent = new XBRLTaggerAgent('test-key');

    try {
        const report = await agent.tagReport(
            mockS2Content,
            'IFRS-S2',
            'LEI-1234567890',
            2024
        );

        console.log('XBRL Output Summary:');
        console.log(`- Standard: ${report.documentParams.standard}`);
        console.log(`- Total Facts: ${report.facts.length}`);

        console.log('First 3 Facts:');
        report.facts.slice(0, 3).forEach(f => {
            console.log(`  [${f.elementId}] = ${f.value} (Unit: ${f.unit || 'N/A'})`);
        });

        // Basic Validation
        if (report.facts.some(f => f.elementId.includes('GrossScope1Emissions'))) {
            console.log('✅ Validation Passed: Found Scope 1 Emissions tag.');
        } else {
            console.warn('⚠️ Validation Warning: Scope 1 tag not found.');
        }

    } catch (e) {
        console.error('Test Failed:', e);
    }
}

testXBRL();
