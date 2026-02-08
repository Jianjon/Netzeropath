import { EmissionSource, ActivityData, Location } from './types';
import { SourceIdentification } from './steps/SourceIdentification';
import { DataCollection } from './steps/DataCollection';
import React, { useState } from 'react';
import { FactorSelection } from './steps/FactorSelection';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';

interface Props {
    onBack?: () => void;
}

type Step = 'identify' | 'collect' | 'calculate';

export const Scope12Orchestrator: React.FC<Props> = ({ onBack }) => {
    const [step, setStep] = useState<Step>('identify');

    // Central State
    const [locations, setLocations] = useState<Location[]>([]);
    const [emissionSources, setEmissionSources] = useState<EmissionSource[]>([]);
    const [data, setData] = useState<Record<string, ActivityData[]>>({});

    const handleUpdateData = (sourceId: string, activityData: ActivityData[]) => {
        setData(prev => ({ ...prev, [sourceId]: activityData }));
    };

    const getStepNumber = (s: Step) => {
        switch (s) {
            case 'identify': return 1;
            case 'collect': return 2;
            case 'calculate': return 3;
            default: return 1;
        }
    };

    const stepNum = getStepNumber(step);

    const renderStep = () => {
        switch (step) {
            case 'identify':
                return (
                    <SourceIdentification
                        onNext={() => setStep('collect')}
                        sources={emissionSources}
                        locations={locations}
                        onUpdateLocations={setLocations}
                        onUpdate={setEmissionSources}
                        onBack={onBack || (() => { })}
                    />
                );
            case 'collect':
                return (
                    <DataCollection
                        onNext={() => setStep('calculate')}
                        onBack={() => setStep('identify')}
                        sources={emissionSources}
                        locations={locations}
                        data={data}
                        onUpdate={setData}
                    />
                );
            case 'calculate':
                return (
                    <FactorSelection
                        onComplete={onBack || (() => { })}
                        onBack={() => setStep('collect')}
                        sources={emissionSources}
                        data={data}
                        onUpdate={setData}
                    />
                );
            default:
                return null;
        }
    };

    // Prepare context data for AI
    const contextData = {
        phase: 'Do',
        step,
        boundary: { locations },
        sources: emissionSources,
        data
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
                        <span>Step {stepNum} of 3</span>
                        <span>{Math.round((stepNum / 3) * 100)}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-600 transition-all duration-500 ease-out"
                            style={{ width: `${(stepNum / 3) * 100}%` }}
                        />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-400">
                        <span className={stepNum >= 1 ? 'text-blue-600 font-bold' : ''}>排放源識別</span>
                        <span className={stepNum >= 2 ? 'text-blue-600 font-bold' : ''}>數據收集</span>
                        <span className={stepNum >= 3 ? 'text-blue-600 font-bold' : ''}>係數計算</span>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto pb-20">
                    {renderStep()}
                </div>
            </div>
        </BaseModuleWrapper>
    );
};
