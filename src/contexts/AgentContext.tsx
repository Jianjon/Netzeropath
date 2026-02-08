import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { GeminiService, geminiService } from '../services/GeminiService';

// M0 Agents
import { TopicSuggesterAgent } from '../agents/m0/TopicSuggesterAgent';
import { SASBClassifierAgent } from '../agents/m0/SASBClassifierAgent';
import { ProfileWriterAgent } from '../agents/m0/ProfileWriterAgent';
import { ProfileRefinerAgent } from '../agents/m0/ProfileRefinerAgent';
import { ConsistencyValidatorAgent } from '../agents/m0/ConsistencyValidatorAgent';

// M1 Agents
import { IndustryBenchmarkAgent } from '../agents/m1/IndustryBenchmarkAgent';
import { TopicIdentifierAgent } from '../agents/m1/TopicIdentifierAgent';
import { DisclosureWriterAgent } from '../agents/m1/DisclosureWriterAgent';

// M2 Agents
import { S1GovernanceAgent } from '../agents/m2/S1GovernanceAgent';
import { S1RiskManagementAgent } from '../agents/m2/S1RiskManagementAgent';

// M4 Agents
import { FinancialImpactAgent } from '../agents/m4/FinancialImpactAgent';
import { FinancialDataCollectorAgent } from '../agents/m4/FinancialDataCollectorAgent';
import { ClimateOppValuationAgent } from '../agents/m4/ClimateOppValuationAgent';
import { CarbonCreditAgent } from '../agents/m4/CarbonCreditAgent';
import { S2ReportWriterAgent } from '../agents/m4/S2ReportWriterAgent';
import { Scope3AnalyzerAgent } from '../agents/m4/Scope3AnalyzerAgent';
import { TransitionPlanAgent } from '../agents/m4/TransitionPlanAgent';
import { S2ComplianceAgent } from '../agents/m4/S2ComplianceAgent';
import { S2StrategyAgent } from '../agents/m4/S2StrategyAgent';
import { RiskIdentifierAgent } from '../agents/m3/RiskIdentifierAgent';
import { DiagramGenerationAgent } from '../agents/common/DiagramGenerationAgent';
import { NatureLocationAgent } from '../agents/m3_5/NatureLocationAgent';
import { NatureClimateNexusAgent } from '../agents/m3_5/NatureClimateNexusAgent';
import { ImpactDependencyAgent } from '../agents/m3_5/ImpactDependencyAgent';
import { FinancialRiskAgent } from '../agents/m3_5/FinancialRiskAgent';
import { NatureStrategyAgent } from '../agents/m3_5/NatureStrategyAgent';
import { TNFDReportAgent } from '../agents/m3_5/TNFDReportAgent';

export interface AgentContextValue {
    // Shared Services
    geminiService: GeminiService;

    // M0 Agents
    topicSuggester: TopicSuggesterAgent;
    sasbClassifier: SASBClassifierAgent;
    profileWriter: ProfileWriterAgent;
    profileRefiner: ProfileRefinerAgent;
    consistencyValidator: ConsistencyValidatorAgent;

    // M1 Agents
    industryBenchmark: IndustryBenchmarkAgent;
    topicIdentifier: TopicIdentifierAgent;
    disclosureWriter: DisclosureWriterAgent;

    // M2 Agents
    s1Governance: S1GovernanceAgent;
    s1Risk: S1RiskManagementAgent;

    // M4 Agents
    financialDataCollector: FinancialDataCollectorAgent;
    climateOppValuation: ClimateOppValuationAgent;
    carbonCredit: CarbonCreditAgent;
    financialImpact: FinancialImpactAgent;
    s2ReportWriter: S2ReportWriterAgent;
    scope3Analyzer: Scope3AnalyzerAgent;
    transitionPlan: TransitionPlanAgent;
    s2Compliance: S2ComplianceAgent;
    s2Strategy: S2StrategyAgent;

    // M3 Agents
    riskIdentifier: RiskIdentifierAgent;

    // M3.5 Agents (TNFD)
    natureLocation: NatureLocationAgent;
    natureClimateNexus: NatureClimateNexusAgent;
    impactDependency: ImpactDependencyAgent;
    financialRisk: FinancialRiskAgent;
    natureStrategy: NatureStrategyAgent;
    tnfdReport: TNFDReportAgent;

    // Common Agents
    diagramGenerator: DiagramGenerationAgent;

    isReady: boolean;
}

const AgentContext = createContext<AgentContextValue | undefined>(undefined);

export const AgentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isGeminiServiceReady, setIsGeminiServiceReady] = useState(false);

    useEffect(() => {
        // Read API Key from environment variable
        const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || '';

        // TODO: API Key validation is currently disabled due to invalid key.
        // Once a valid key is obtained, set the condition below to check for real key.
        const useRealAPI = true; // ✅ Enabled with new valid API key

        if (useRealAPI && apiKey && apiKey !== 'dummy-key') {
            // Real API Key found - enable live AI calls
            console.log('[AgentContext] Gemini API Key detected. Using LIVE mode.');
            geminiService.initialize(apiKey);
            geminiService.setMockMode(false); // Use real AI
        } else {
            // No valid API Key - fallback to mock mode with detailed responses
            console.warn('[AgentContext] Using MOCK mode (API Key invalid or disabled). AI responses are simulated.');
            geminiService.initialize('dummy-key');
            geminiService.setMockMode(true);
        }
        setIsGeminiServiceReady(true);
    }, []);

    const agents = useMemo(() => {
        if (!isGeminiServiceReady) {
            return null;
        }

        const dummyKey = 'dummy-key';

        return {
            geminiService,
            topicSuggester: new TopicSuggesterAgent(dummyKey),
            sasbClassifier: new SASBClassifierAgent(dummyKey),
            profileWriter: new ProfileWriterAgent(dummyKey),
            profileRefiner: new ProfileRefinerAgent(dummyKey),
            consistencyValidator: new ConsistencyValidatorAgent(dummyKey),
            industryBenchmark: new IndustryBenchmarkAgent(dummyKey),
            topicIdentifier: new TopicIdentifierAgent(dummyKey),
            disclosureWriter: new DisclosureWriterAgent(dummyKey),
            s1Governance: new S1GovernanceAgent(dummyKey),
            s1Risk: new S1RiskManagementAgent(dummyKey),
            // M4
            financialDataCollector: new FinancialDataCollectorAgent(),
            climateOppValuation: new ClimateOppValuationAgent(),
            carbonCredit: new CarbonCreditAgent(),
            financialImpact: new FinancialImpactAgent(dummyKey),
            s2ReportWriter: new S2ReportWriterAgent(dummyKey),
            scope3Analyzer: new Scope3AnalyzerAgent(dummyKey),
            transitionPlan: new TransitionPlanAgent(dummyKey),
            s2Compliance: new S2ComplianceAgent(dummyKey),
            s2Strategy: new S2StrategyAgent(dummyKey),
            // M3
            // M3
            riskIdentifier: new RiskIdentifierAgent(dummyKey),
            // M3.5 (TNFD)
            natureLocation: new NatureLocationAgent(dummyKey),
            natureClimateNexus: new NatureClimateNexusAgent(dummyKey),
            impactDependency: new ImpactDependencyAgent(dummyKey),
            financialRisk: new FinancialRiskAgent(dummyKey),
            natureStrategy: new NatureStrategyAgent(dummyKey),
            tnfdReport: new TNFDReportAgent(dummyKey),
            // Common
            diagramGenerator: new DiagramGenerationAgent(dummyKey),
            isReady: true,
        };
    }, [isGeminiServiceReady]);

    if (!agents) {
        return <div className="p-4 text-center text-slate-500">Initializing AI Agents...</div>;
    }

    return (
        <AgentContext.Provider value={agents}>
            {children}
        </AgentContext.Provider>
    );
};

export const useAgents = () => {
    const context = useContext(AgentContext);
    if (!context) {
        throw new Error('useAgents must be used within an AgentProvider');
    }
    return context;
};
