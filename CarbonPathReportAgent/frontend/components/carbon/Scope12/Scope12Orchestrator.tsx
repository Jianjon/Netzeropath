import { EmissionSource, ActivityData, Location } from './types';
import { SourceIdentification } from './steps/SourceIdentification';
import { DataCollection } from './steps/DataCollection';
import React, { useState } from 'react';
import { FactorSelection } from './steps/FactorSelection';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';

interface Props {
    onBack?: () => void;
}

export const Scope12Orchestrator: React.FC<Props> = ({ onBack }) => {
    const [step, setStep] = useState(1);

    // Central State
    const [locations, setLocations] = useState<Location[]>([{ id: 'default', name: '預設場域' }]);
    const [sources, setSources] = useState<EmissionSource[]>([]);
    const [data, setData] = useState<ActivityData[]>([]);

    const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <SourceIdentification
                        locations={locations}
                        onUpdateLocations={setLocations}
                        sources={sources}
                        onUpdate={setSources}
                        onNext={nextStep}
                        onBack={onBack || (() => { })}
                    />
                );
            case 2:
                return <DataCollection locations={locations} sources={sources} data={data} onUpdate={setData} onNext={nextStep} onBack={prevStep} />;
            case 3:
                return <FactorSelection sources={sources} data={data} onUpdate={setData} onNext={() => { }} onBack={prevStep} />;
            default:
                return null;
        }
    };

    // Prepare context data for AI
    const contextData = {
        phase: 'Do',
        step,
        sourcesCount: sources.length,
        dataCount: data.length,
        totalSources: sources.map(s => s.name)
    };

    return (
        <BaseModuleWrapper
            moduleId="CARBON_SCOPE_1_2"
            moduleName="範疇一 & 二盤查 - 執行階段"
            initialData={contextData}
        >
            <div className="h-full">
                {/* Progress Indicator */}
                <div className="mb-8 max-w-4xl mx-auto">
                    <div className="flex items-center justify-between text-sm font-medium text-gray-500 mb-2">
                        <span>Step {step} of 3</span>
                        <span>{Math.round((step / 3) * 100)}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-600 transition-all duration-500 ease-out"
                            style={{ width: `${(step / 3) * 100}%` }}
                        />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-400">
                        <span className={step >= 1 ? 'text-blue-600 font-bold' : ''}>排放源識別</span>
                        <span className={step >= 2 ? 'text-blue-600 font-bold' : ''}>數據收集</span>
                        <span className={step >= 3 ? 'text-blue-600 font-bold' : ''}>係數計算</span>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto pb-20">
                    {renderStep()}
                </div>
            </div>
        </BaseModuleWrapper>
    );
};
