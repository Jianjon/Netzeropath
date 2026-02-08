import React, { useState } from 'react';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';
import { useScope3GHG } from './hooks/useScope3GHG';
import { Step1_Screening } from './steps/Step1_Screening';
import { ModuleDetail } from '../../ModuleDetail';
import { TOPIC_CARBON } from '../../../constants/carbon_inventory';
import { AssistantPane } from '../../editor/AssistantPane';

export const Scope3GHGManager: React.FC = () => {
    // Manages whether to show the Intro UI or the Tool UI
    const [showIntro, setShowIntro] = useState(true);

    // In a real implementation, we would manage "activeStep" here
    const [activeStep, setActiveStep] = useState(1);

    const dataProvider = async () => {
        // Logic to pre-fetch context if needed
        return {};
    };

    if (showIntro) {
        // Find the C3_GHG module definition
        const moduleData = TOPIC_CARBON.modules.find(m => m.id === 'C3_GHG');
        if (!moduleData) return <div>Module Data Not Found</div>;

        return (
            <div className="p-8 max-w-7xl mx-auto">
                <ModuleDetail
                    module={moduleData}
                    onGoBack={() => {
                        // If standard back behavior is needed, this might need to be passed from parent
                        // For now, we just don't offer a "Back to Dashboard" if in Intro mode? 
                        // Actually, Dashboard is the parent. We probably need a global back?
                        // But since we don't have onBack prop here, we can't clear the active view.
                        // Assuming App.tsx handles global back via Sidebar or similar.
                    }}
                    onStart={() => setShowIntro(false)}
                    startLabel="開始 GHG 盤查"
                />
            </div>
        );
    }

    const [isAssistantCollapsed, setIsAssistantCollapsed] = useState(false);

    return (
        <BaseModuleWrapper
            moduleId="carbon-scope3-ghg"
            moduleName="Scope 3: GHG Protocol"
            dataProvider={dataProvider}
        >
            <div className="bg-gray-50 min-h-screen pb-20">
                <div className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-200">
                    <button
                        onClick={() => setShowIntro(true)}
                        className="text-sm text-gray-500 hover:text-gray-700 flex items-center"
                    >
                        <i className="fa-solid fa-arrow-left mr-2"></i>
                        返回介紹頁
                    </button>
                    <div className="text-lg font-semibold text-gray-800">
                        Scope 3: GHG Protocol 價值鏈盤查
                    </div>
                </div>

                <div className="flex flex-row max-w-7xl mx-auto px-6 py-8 gap-6">
                    {/* Main Content Area */}
                    <div className="flex-grow min-w-0">
                        <header className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">Value Chain Inventory</h1>
                            <p className="text-gray-600 mt-2">Comprehensive 15-category assessment.</p>
                        </header>

                        <div className="flex mb-8 border-b border-gray-200 overflow-x-auto">
                            {[1, 2, 3].map(step => (
                                <button
                                    key={step}
                                    onClick={() => setActiveStep(step)}
                                    className={`px-6 py-3 font-medium text-sm whitespace-nowrap ${activeStep === step ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                >
                                    {step === 1 ? '1. Category Screening' : step === 2 ? '2. Activity Data' : '3. Report Generation'}
                                </button>
                            ))}
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200/60 min-h-[500px]">
                            {activeStep === 1 && <Step1_Screening />}
                            {activeStep > 1 && (
                                <div className="text-center py-20 text-gray-500">
                                    <i className="fa-solid fa-person-digging text-4xl mb-4 text-blue-200"></i>
                                    <p>Work in Progress: Step {activeStep}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Sidebar: AI Assistant (Agent) */}
                    <div className={`flex-shrink-0 hidden lg:block sticky top-6 h-[calc(100vh-8rem)] transition-all duration-300 ${isAssistantCollapsed ? 'w-12' : 'w-80'}`}>
                        <AssistantPane
                            mode="tcfd" // Re-using TCFD agent mode for Chat Interface
                            tcfdContext={{ projectId: 'dummy-scope3-project' }} // Dummy context for chat
                            isCollapsed={isAssistantCollapsed}
                            onToggleCollapse={() => setIsAssistantCollapsed(!isAssistantCollapsed)}
                        />
                    </div>
                </div>
            </div>
        </BaseModuleWrapper>
    );
};
