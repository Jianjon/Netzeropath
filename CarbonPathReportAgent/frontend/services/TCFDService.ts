import axios, { AxiosInstance } from 'axios';
import {
    ProjectContext,
    GovernanceOutput,
    RiskLibrary,
    MaterialityAssessment,
    ScenarioResults,
    MetricsOutput,
    RiskProcessOutput,
    TCFDReport,
    APIError,
} from './types';

class TCFDService {
    private api: AxiosInstance;
    private baseURL: string;

    constructor() {
        // Get API base URL from environment or use default
        this.baseURL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080') + '/api/tcfd';

        this.api = axios.create({
            baseURL: this.baseURL,
            timeout: 30000, // 30 seconds
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // Add request interceptor for auth tokens
        this.api.interceptors.request.use(
            (config) => {
                const token = localStorage.getItem('auth_token');
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // Add response interceptor for error handling
        this.api.interceptors.response.use(
            (response) => response,
            (error) => {
                const apiError: APIError = {
                    message: error.response?.data?.message || error.message || 'Unknown error',
                    code: error.response?.status?.toString(),
                    details: error.response?.data,
                };
                return Promise.reject(apiError);
            }
        );
    }

    /**
     * Get Project Context by ID
     */
    async getProjectContext(projectId: string): Promise<ProjectContext> {
        const response = await this.api.get(`/projects/${projectId}`);
        return response.data;
    }

    /**
     * Create new project
     */
    async createProject(data: Partial<ProjectContext>): Promise<ProjectContext> {
        const response = await this.api.post('/projects', data);
        return response.data;
    }

    /**
     * Update Project Context
     */
    async updateProjectContext(
        projectId: string,
        data: Partial<ProjectContext>
    ): Promise<ProjectContext> {
        const response = await this.api.patch(`/projects/${projectId}`, data);
        return response.data;
    }

    /**
     * Generate Governance Output (GovernanceAgent)
     */
    async generateGovernance(projectId: string): Promise<GovernanceOutput> {
        const response = await this.api.post(`/projects/${projectId}/governance/generate`);
        return response.data;
    }

    /**
     * Get Governance Output
     */
    async getGovernance(projectId: string): Promise<GovernanceOutput | null> {
        try {
            const response = await this.api.get(`/projects/${projectId}/governance`);
            return response.data;
        } catch (error: any) {
            if (error.code === '404') return null;
            throw error;
        }
    }

    /**
     * Generate Risk Library (ConsultantAgent)
     */
    async generateRiskLibrary(projectId: string): Promise<RiskLibrary> {
        const response = await this.api.post(`/projects/${projectId}/risks/generate`);
        return response.data;
    }

    /**
     * Get Risk Library
     */
    async getRiskLibrary(projectId: string): Promise<RiskLibrary | null> {
        try {
            const response = await this.api.get(`/projects/${projectId}/risks`);
            return response.data;
        } catch (error: any) {
            if (error.code === '404') return null;
            throw error;
        }
    }

    /**
     * Assess Materiality (RiskAssetMappingAgent)
     */
    async assessMateriality(projectId: string): Promise<MaterialityAssessment> {
        const response = await this.api.post(`/projects/${projectId}/materiality/generate`);
        return response.data;
    }

    /**
     * Get Materiality Assessment
     */
    async getMateriality(projectId: string): Promise<MaterialityAssessment | null> {
        try {
            const response = await this.api.get(`/projects/${projectId}/materiality`);
            return response.data;
        } catch (error: any) {
            if (error.code === '404') return null;
            throw error;
        }
    }

    /**
     * Run Scenario Analysis (ScenarioAgent)
     */
    async runScenarios(projectId: string): Promise<ScenarioResults> {
        const response = await this.api.post(`/projects/${projectId}/scenarios/generate`);
        return response.data;
    }

    /**
     * Get Scenario Results
     */
    async getScenarios(projectId: string): Promise<ScenarioResults | null> {
        try {
            const response = await this.api.get(`/projects/${projectId}/scenarios`);
            return response.data;
        } catch (error: any) {
            if (error.code === '404') return null;
            throw error;
        }
    }

    /**
     * Generate Metrics & Targets (MetricsAgent)
     */
    async generateMetrics(projectId: string): Promise<MetricsOutput> {
        const response = await this.api.post(`/projects/${projectId}/metrics/generate`);
        return response.data;
    }

    /**
     * Get Metrics Output
     */
    async getMetrics(projectId: string): Promise<MetricsOutput | null> {
        try {
            const response = await this.api.get(`/projects/${projectId}/metrics`);
            return response.data;
        } catch (error: any) {
            if (error.code === '404') return null;
            throw error;
        }
    }

    /**
     * Define Risk Process (RiskManagementAgent)
     */
    async defineRiskProcess(projectId: string): Promise<RiskProcessOutput> {
        const response = await this.api.post(`/projects/${projectId}/risk-process/generate`);
        return response.data;
    }

    /**
     * Get Risk Process
     */
    async getRiskProcess(projectId: string): Promise<RiskProcessOutput | null> {
        try {
            const response = await this.api.get(`/projects/${projectId}/risk-process`);
            return response.data;
        } catch (error: any) {
            if (error.code === '404') return null;
            throw error;
        }
    }

    /**
     * Generate Final Report (ReportRefinerAgent)
     */
    async generateReport(projectId: string): Promise<TCFDReport> {
        const response = await this.api.post(`/projects/${projectId}/report/generate`);
        return response.data;
    }

    /**
     * Get Final Report
     */
    async getReport(projectId: string): Promise<TCFDReport | null> {
        try {
            const response = await this.api.get(`/projects/${projectId}/report`);
            return response.data;
        } catch (error: any) {
            if (error.code === '404') return null;
            throw error;
        }
    }

    /**
     * Get all outputs for a project
     */
    async getAllOutputs(projectId: string): Promise<{
        governance: GovernanceOutput | null;
        riskLibrary: RiskLibrary | null;
        materiality: MaterialityAssessment | null;
        scenarios: ScenarioResults | null;
        metrics: MetricsOutput | null;
        riskProcess: RiskProcessOutput | null;
        report: TCFDReport | null;
    }> {
        const [governance, riskLibrary, materiality, scenarios, metrics, riskProcess, report] =
            await Promise.all([
                this.getGovernance(projectId),
                this.getRiskLibrary(projectId),
                this.getMateriality(projectId),
                this.getScenarios(projectId),
                this.getMetrics(projectId),
                this.getRiskProcess(projectId),
                this.getReport(projectId),
            ]);

        return {
            governance,
            riskLibrary,
            materiality,
            scenarios,
            metrics,
            riskProcess,
            report,
        };
    }

    // Chat History
    async getChatHistory(projectId: string): Promise<any[]> {
        const response = await this.api.get(`/projects/${projectId}/chat`);
        return response.data;
    }

    async sendChatMessage(projectId: string, message: any): Promise<void> {
        await this.api.post(`/projects/${projectId}/chat`, message);
    }

    /**
     * Record a user decision
     */
    async recordDecision(decision: {
        projectId: string;
        module: string;
        step: string;
        decisionType: string;
        content: any;
    }): Promise<string> {
        const response = await this.api.post(`/decisions`, decision);
        return response.data.id;
    }
}

// Export singleton instance
export const tcfdService = new TCFDService();
export default tcfdService;
