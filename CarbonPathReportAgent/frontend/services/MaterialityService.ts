import axios from 'axios';

// Define types for Agent Responses (simplified)
export interface AgentResponse {
    id: string;
    type: string;
    from: string;
    to: string;
    content: any;
}

export interface MaterialityState {
    currentStep: number;
    projectContext: any;
    industryAnalysis: any;
    stakeholderEngagement: any;
    impactAssessment: any;
    doubleMateriality: any;
    governanceReview: any;
    finalReport: any;
}

class MaterialityService {
    private baseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080') + '/api/materiality'; // Adjust port if needed

    /**
     * Trigger a specific agent with a task and payload
     */
    async triggerAgent(
        agentName: string,
        task: string,
        payload: any = {},
        projectId: string = 'default-project'
    ): Promise<AgentResponse> {
        try {
            const response = await axios.post(`${this.baseUrl}/agent/trigger`, {
                agentName,
                task,
                payload,
                projectId
            });
            return response.data;
        } catch (error) {
            console.error(`Error triggering agent ${agentName}:`, error);
            throw error;
        }
    }

    /**
     * Save the entire state of the materiality module
     */
    async saveState(projectId: string, state: MaterialityState): Promise<void> {
        try {
            await axios.post(`${this.baseUrl}/state/save`, {
                projectId,
                state
            });
            console.log('State saved successfully');
        } catch (error) {
            console.error('Error saving state:', error);
            throw error;
        }
    }

    /**
     * Load the state of the materiality module
     */
    async loadState(projectId: string): Promise<MaterialityState | null> {
        try {
            const response = await axios.get(`${this.baseUrl}/state/load/${projectId}`);
            return response.data as MaterialityState;
        } catch (error) {
            console.error('Error loading state:', error);
            return null;
        }
    }

    /**
     * Get project details
     */
    async getProject(projectId: string): Promise<any> {
        try {
            // Adjust URL to point to project routes
            const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'}/api/projects/${projectId}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching project:', error);
            throw error;
        }
    }
}

export const materialityService = new MaterialityService();
