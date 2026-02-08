import React, { useState } from 'react';
import { IFRSS2Provider, useIFRSS2, ifrsS2AgentService } from './contexts/IFRSS2Context';
import { Step1_Import } from './steps/Step1_Import';
import { Step2_AssetData } from './steps/Step2_AssetData';
import { Step3_FinancialImpact } from './steps/Step3_FinancialImpact';
import { Step4_StrategyCost } from './steps/Step4_StrategyCost';
import { Step5_NetImpact } from './steps/Step5_NetImpact';
import { Step6_ValueChain } from './steps/Step6_ValueChain';
import { Step7_Report } from './steps/Step7_Report';
import { StepWizardTemplate } from '../templates/StepWizardTemplate';
import { AgentCouncil } from '../AgentCouncil/AgentCouncil';

interface IFRSS2WizardProps {
    isAssistantOpen: boolean;
    onCloseAssistant: () => void;
    onProjectChange?: (name: string | undefined) => void;
}

const IFRSS2WizardContent: React.FC<IFRSS2WizardProps> = ({ isAssistantOpen = false, onCloseAssistant, onProjectChange }) => {
    const {
        currentStep,
        setCurrentStep,
        isLoading,
        tcfdData,
        messages,
        setMessages,
        projects,
        currentProjectId,
        selectedRisks,
        assetFinancialData,
        financialImpacts,
        strategyCosts,
        netImpacts,
        valueChainAnalysis,
        reportData
    } = useIFRSS2();

    const [sidebarWidth, setSidebarWidth] = useState(400);

    const steps = [
        { number: 1, title: '導入數據', description: '導入 TCFD 數據', component: <Step1_Import /> },
        { number: 2, title: '資產財務', description: '設定資產財務數據', component: <Step2_AssetData /> },
        { number: 3, title: '影響量化', description: '計算財務衝擊', component: <Step3_FinancialImpact /> },
        { number: 4, title: '策略成本', description: '估算應對成本', component: <Step4_StrategyCost /> },
        { number: 5, title: '淨影響', description: '分析淨財務影響', component: <Step5_NetImpact /> },
        { number: 6, title: '價值鏈', description: '評估價值鏈影響', component: <Step6_ValueChain /> },
        { number: 7, title: '報告生成', description: '生成 IFRS S2 報告', component: <Step7_Report /> }
    ];

    const contextData = {
        selectedRisks,
        assetFinancialData,
        financialImpacts,
        strategyCosts,
        netImpacts,
        valueChainAnalysis,
        reportData
    };

    // Sync project name to parent
    React.useEffect(() => {
        if (onProjectChange) {
            const project = projects.find(p => p.id === currentProjectId);
            console.log("IFRSS2Wizard useEffect:", { currentProjectId, projectsCount: projects.length, projectName: project?.name });
            onProjectChange(project?.name);
        }
    }, [currentProjectId, projects, onProjectChange]);

    const handleNext = () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const currentStepInfo = steps.find(s => s.number === currentStep) || steps[0];

    return (
        <>
            <StepWizardTemplate
                title={currentStepInfo.title}
                description={currentStepInfo.description}
                currentStep={currentStep}
                onNext={handleNext}
                onBack={handleBack}
                canGoNext={!isLoading}
                steps={steps.map(s => ({ number: s.number, title: s.title, description: s.description }))}
                isNextLoading={isLoading}
            >
                {/* Render current step component */}
                {steps.find(s => s.number === currentStep)?.component}
            </StepWizardTemplate>

            <AgentCouncil
                isOpen={isAssistantOpen}
                onClose={onCloseAssistant || (() => { })}
                sidebarWidth={sidebarWidth}
                setSidebarWidth={setSidebarWidth}
                profile={tcfdData?.profile || {}}
                setProfile={() => { }} // Read-only for now in IFRS S2
                agentService={ifrsS2AgentService as any}
                currentStep={currentStep}
                contextData={contextData}
                messages={messages}
                setMessages={setMessages}
            />
        </>
    );
};

export const IFRSS2Wizard: React.FC<IFRSS2WizardProps> = (props) => {
    return (
        <IFRSS2Provider>
            <IFRSS2WizardContent {...props} />
        </IFRSS2Provider>
    );
};
