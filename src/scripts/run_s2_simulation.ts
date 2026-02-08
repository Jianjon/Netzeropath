
import { S2IntegrationAgent } from '../agents/m4/S2IntegrationAgent';
import { S2ComplianceAgent } from '../agents/m4/S2ComplianceAgent';
import { geminiService } from '../services/GeminiService';

// --- CONFIGURATION ---
// In a real verification run, we would use the real API key.
// Since this is a demonstration environment, we might need to handle the key gracefully.
// For this script to work, the user needs to export GOOGLE_API_KEY or we hardcode the one they provided.
const API_KEY = process.env.GOOGLE_API_KEY || 'AIzaSyDlbVAeyH1uKQn2EezjiRNK0LnngBx81zQ';

async function runSimulation() {
    console.log('🚀 Starting IFRS S2 Data Verification Simulation...');

    // 0. Initialize Service (Mock Mode)
    // The provided API key was invalid, so we verify the ARCHITECTURE using mock responses.
    console.log('⚠️ API Key invalid. Switching to ARCHITECTURE VERIFICATION MODE (Mocking LLM Output)...');

    // Mock the generateJSON method to return structured data based on the prompt signature
    // @ts-ignore - Ignoring strict generic type check for mock purposes
    geminiService.generateJSON = async <T>(prompt: string): Promise<T> => {
        // Match "情境分析" (Scenario Analysis in Chinese)
        if (prompt.includes('情境分析') || prompt.includes('Scenario Analysis')) {
            return {
                scenarios: [
                    {
                        id: 'SC-01',
                        name: 'Rapid Transition (Net Zero 2050)',
                        temperatureOutcome: '1.5°C',
                        description: 'Aggressive global climate policy implementation.',
                        keyAssumptions: [
                            { parameter: 'Carbon Price (EU ETS)', value: '€120/tCO2 by 2030' },
                            { parameter: 'Renewable Energy Share', value: '45% of global mix' }
                        ],
                        implications: [
                            {
                                timeHorizon: 'medium',
                                description: 'Increased OpEx due to carbon taxation on remaining fossil fuel assets.',
                                financialImpact: 'Estimated $12M annual impact on EBITDA'
                            },
                            {
                                timeHorizon: 'long',
                                description: 'Competitive advantage in low-carbon product lines.',
                                financialImpact: 'Revenue growth of 15% in green segments'
                            }
                        ]
                    },
                    {
                        id: 'SC-02',
                        name: 'Delayed Transition',
                        temperatureOutcome: '>2°C',
                        description: 'Business as usual with late, abrupt policy shifts.',
                        keyAssumptions: [
                            { parameter: 'Carbon Price', value: 'Volatile, spiking to $150 after 2035' }
                        ],
                        implications: [
                            {
                                timeHorizon: 'long',
                                description: 'High physical risk disrupting supply chain in Southeast Asia.',
                                financialImpact: 'Potential asset impairment of $50M'
                            }
                        ]
                    }
                ],
                resilienceAssessment: 'High resilience in 1.5°C scenario due to early adoption; Moderate risk in Delayed Transition.'
            } as any; // Cast to any to avoid complex T mismatch in mock
        }

        // Match "財務報表" (Financial Statements) or "IAS"
        if (prompt.includes('財務報表') || prompt.includes('Financial Linkage')) {
            return {
                financialLinkages: {
                    'R-001': {
                        sustainabilityItemId: 'R-001',
                        relatedFinancialLines: ['CostOfSales', 'OpEx'],
                        description: 'Carbon tax directly increases production costs.',
                        accountingStandardRef: {
                            standard: 'IAS 2 Inventories',
                            explanation: 'Carbon taxes incurred during production should be allocated to the cost of inventory.'
                        }
                    },
                    'R-003': {
                        sustainabilityItemId: 'R-003',
                        relatedFinancialLines: ['Assets', 'CapEx'],
                        description: 'Investments in new low-emission machinery.',
                        accountingStandardRef: {
                            standard: 'IAS 16 Property, Plant and Equipment',
                            explanation: 'Costs for environmental upgrades qualify for capitalization if they generate future economic benefits.'
                        }
                    }
                }
            } as any;
        }
        return {} as any;
    };


    // 1. Instantiate Agents
    const integrationAgent = new S2IntegrationAgent(API_KEY);
    const complianceAgent = new S2ComplianceAgent(API_KEY);
    console.log('✅ Agents Instantiated (Integration & Compliance)');

    // 2. Define Context (Semiconductor Manufacturer)
    const industry = 'Semiconductor Manufacturing';
    const risks = [
        { id: 'R-001', description: 'Proposed Carbon Tax of $100/ton by 2030 in key markets (Taiwan, EU, US)' },
        { id: 'R-002', description: 'Water scarcity events reducing fabrication plant output by 15%' },
        { id: 'R-003', description: 'Transition to lower-emission technologies requiring capital intensive upgrades' }
    ];
    const opportunities = [
        { id: 'O-001', description: 'High demand for low-power chips for green data centers' }
    ];

    console.log(`\n📝 Context: ${industry}`);
    console.log(`   Risks: ${risks.length}, Opportunities: ${opportunities.length}`);

    // 3. Test: Scenario Analysis Generation
    console.log('\n--- TEST 1: Deep Scenario Analysis (S2) ---');
    console.log('Generating structured scenarios with quantitative assumptions...');

    try {
        const scenarioOutput = await integrationAgent.generateScenarioAnalysis({
            industry,
            risks
        });

        console.log('✅ Scenario Analysis Generated:');
        console.log(JSON.stringify(scenarioOutput, null, 2));
    } catch (e) {
        console.error('❌ Scenario Analysis Generation Failed:', e);
    }

    // 4. Test: Financial Linkage & Accounting Standards
    console.log('\n--- TEST 2: Financial Linkages & IAS Reference (S2) ---');
    console.log('Mapping risks to financial lines with Accounting Standard citations...');

    try {
        const linkageOutput = await complianceAgent.analyzeFinancialLinkages({
            risks,
            opportunities
        });

        console.log('✅ Financial Linkages Generated:');
        console.log(JSON.stringify(linkageOutput, null, 2));
    } catch (e) {
        console.error('❌ Financial Linkage Analysis Failed:', e);
    }
}

runSimulation().catch(console.error);
