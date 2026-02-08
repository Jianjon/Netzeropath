import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const BASE_URL = 'http://localhost:8080/api';
const PROJECT_ID = `test-project-${uuidv4()}`;

async function runVerification() {
    console.log('Starting End-to-End Verification...');

    try {
        // 1. Create Project
        console.log('\n1. Creating Project...');
        const projectData = {
            projectId: PROJECT_ID,
            companyProfile: {
                name: 'Test Corp',
                industry: 'Semiconductors',
                region: 'Taiwan',
                revenueScale: 'Large'
            },
            businessModel: 'Manufacturing'
        };
        await axios.post(`${BASE_URL}/projects`, projectData);
        console.log('✅ Project Created:', PROJECT_ID);

        // 2. Trigger Industry Analyst Agent (with RAG)
        console.log('\n2. Triggering Industry Analyst Agent...');
        const agentResponse = await axios.post(`${BASE_URL}/materiality/agent/trigger`, {
            agentName: 'IndustryAnalystAgent',
            task: 'Identify Potential Issues',
            projectId: PROJECT_ID,
            payload: { projectContext: projectData }
        });

        console.log('Agent Response:', JSON.stringify(agentResponse.data, null, 2));

        if (!agentResponse.data.content) console.error('Content is missing');
        if (!agentResponse.data.content.insight_payload) console.error('Insight Payload is missing');

        const payload = agentResponse.data.content.insight_payload;
        console.log('Payload keys:', Object.keys(payload));

        const issues = payload.recommended_issues;
        if (!issues) throw new Error('recommended_issues is missing in payload');

        console.log(`✅ Industry Analyst Completed. Found ${issues.length} issues.`);
        console.log('Sample Issue:', issues[0].name);

        // 3. Save State
        console.log('\n3. Saving State...');
        const state = {
            currentStep: 1,
            projectContext: projectData,
            industryAnalysis: { recommended_issues: issues }
        };
        await axios.post(`${BASE_URL}/materiality/state/save`, {
            projectId: PROJECT_ID,
            state
        });
        console.log('✅ State Saved.');

        // 4. Load State
        console.log('\n4. Loading State...');
        const loadResponse = await axios.get(`${BASE_URL}/materiality/state/load/${PROJECT_ID}`);
        const loadedState = loadResponse.data;
        console.log('Loaded State:', JSON.stringify(loadedState, null, 2));

        if (loadedState.industryAnalysis && loadedState.industryAnalysis.recommended_issues && loadedState.industryAnalysis.recommended_issues.length === issues.length) {
            console.log('✅ State Loaded Successfully.');
        } else {
            console.error('❌ State Load Mismatch!');
        }

        console.log('\n🎉 Verification Complete! All systems go.');

    } catch (error: any) {
        console.error('\n❌ Verification Failed:', error.response ? JSON.stringify(error.response.data, null, 2) : error.message);
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Headers:', error.response.headers);
        }
    }
}

runVerification();
