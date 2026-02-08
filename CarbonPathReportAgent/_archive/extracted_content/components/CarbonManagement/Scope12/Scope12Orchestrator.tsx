import React, { useState } from 'react';
import { BoundarySettings, EmissionSource, ActivityData } from './types';
import { BoundarySetting } from './steps/BoundarySetting';
import { SourceIdentification } from './steps/SourceIdentification';
import { DataCollection } from './steps/DataCollection';
import { FactorSelection } from './steps/FactorSelection';
import { Scope12AgentSidebar } from './agents/Scope12AgentSidebar';

interface Props {
    onBack?: () => void;
}

export const Scope12Orchestrator: React.FC<Props> = ({ onBack }) => {
    const [step, setStep] = useState(1);

    // Central State
    const [boundary, setBoundary] = useState<BoundarySettings>({
        organizationBoundary: 'Operational Control',
        operationalBoundary: ['Scope 1', 'Scope 2']
    });
    const [sources, setSources] = useState<EmissionSource[]>([]);
    const [data, setData] = useState<ActivityData[]>([]);

    const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const renderStep = () => {
        switch (step) {
            case 1:
                return <BoundarySetting data={boundary} onUpdate={setBoundary} onNext={nextStep} />;
            case 2:
                return <SourceIdentification sources={sources} onUpdate={setSources} onNext={nextStep} onBack={prevStep} />;
            case 3:
                return <DataCollection sources={sources} data={data} onUpdate={setData} onNext={nextStep} onBack={prevStep} />;
            case 4:
                return <FactorSelection sources={sources} data={data} onUpdate={setData} onBack={prevStep} />;
            default:
                return null;
        }
    };

    return (
        <div className="h-full">
            {/* Progress Indicator */}
            <div className="mb-8 max-w-4xl mx-auto">
                <div className="flex items-center justify-between text-sm font-medium text-gray-500 mb-2">
                    <span>Step {step} of 4</span>
                    <span>{Math.round((step / 4) * 100)}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-blue-600 transition-all duration-500 ease-out"
                        style={{ width: `${(step / 4) * 100}%` }}
                    />
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-400">
                    <span className={step >= 1 ? 'text-blue-600 font-bold' : ''}>邊界設定</span>
                    <span className={step >= 2 ? 'text-blue-600 font-bold' : ''}>排放源識別</span>
                    <span className={step >= 3 ? 'text-blue-600 font-bold' : ''}>數據收集</span>
                    <span className={step >= 4 ? 'text-blue-600 font-bold' : ''}>係數計算</span>
                </div>
            </div>

            <div className="max-w-4xl mx-auto pb-20">
                {renderStep()}
            </div>
        </div>
    );
};
