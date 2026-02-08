import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';
import { ProjectContext } from '../types/ProjectContext';

export class ProfileManager extends BaseAgent {
    // Mock Project Context
    private projectContext: ProjectContext = {
        projectId: 'proj_001',
        companyProfile: {
            name: 'Acme Semiconductor Corp',
            industry: 'Semiconductors',
            region: 'Taiwan',
            revenueScale: '> 100B TWD',
            description: 'Leading manufacturer of advanced logic chips.'
        },
        orgStructure: {
            highestGovernanceBody: 'Board of Directors',
            climateCommittee: 'ESG & Sustainability Committee',
            responsibleOfficer: 'Chief Sustainability Officer (CSO)',
            existingPolicies: ['Sustainability Charter', 'Risk Management Policy', 'Code of Conduct']
        },
        assetList: [
            { id: 'a1', name: 'Fab 1 (Hsinchu)', category: 'Production', location: { lat: 24.7, lng: 121.0 }, valueEstimate: 'High' },
            { id: 'a2', name: 'Fab 2 (Tainan)', category: 'Production', location: { lat: 23.0, lng: 120.2 }, valueEstimate: 'High' },
            { id: 'a3', name: 'HQ (Taipei)', category: 'Office', location: { lat: 25.0, lng: 121.5 }, valueEstimate: 'Medium' }
        ],
        ghgInventory: {
            baseYear: '2020',
            scope1: 50000,
            scope2: 150000,
            scope3: 300000
        },
        riskManagement: {
            riskScale: '1-5',
            existingCategories: ['Operational', 'Financial', 'Legal', 'Market']
        },
        userExpertise: 'Intermediate'
    };

    constructor() {
        super(
            'ProfileManager',
            'Data Keeper',
            'Manages company profile data and Project Context.',
            'You are a precise data manager.'
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        // Handle Request for Project Context
        if (message.type === 'QUERY' && message.content.key === 'ProjectContext') {
            this.log('Serving Project Context...');
            return this.createMessage(message.from, 'INFORM', {
                key: 'ProjectContext',
                value: this.projectContext,
                found: true
            }, message);
        }
    }
}
