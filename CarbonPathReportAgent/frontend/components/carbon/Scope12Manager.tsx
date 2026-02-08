import React, { useState } from 'react';
import { ArrowLeft, Settings, Factory, Database, FileText } from 'lucide-react';
import { Scope12Plan } from './Scope12/Scope12Plan';
import { Scope12Orchestrator } from './Scope12/Scope12Orchestrator';
import { Scope12Check } from './Scope12/Scope12Check';
import { Scope12Act } from './Scope12/Scope12Act';

interface Props {
    onBack: () => void;
}

type Phase = 'plan' | 'do' | 'check' | 'act';

const PHASES: { id: Phase; label: string; icon: any; }[] = [
    { id: 'plan', label: '規劃 (Plan)', icon: Settings },
    { id: 'do', label: '執行 (Do)', icon: Factory },
    { id: 'check', label: '查核 (Check)', icon: Database },
    { id: 'act', label: '行動 (Act)', icon: FileText },
];

export const Scope12Manager: React.FC<Props> = ({ onBack }) => {
    const [currentPhase, setCurrentPhase] = useState<Phase>('do');

    const handleNext = (next: Phase) => setCurrentPhase(next);
    const handleBack = (prev: Phase) => setCurrentPhase(prev);

    const renderCombinedContent = () => {
        switch (currentPhase) {
            case 'plan':
                return <Scope12Plan onNext={() => handleNext('do')} />;
            case 'do':
                return <Scope12Orchestrator onBack={() => handleBack('plan')} />;
            case 'check':
                return <Scope12Check onBack={() => handleBack('do')} onNext={() => handleNext('act')} />;
            case 'act':
                return <Scope12Act onBack={() => handleBack('check')} />;
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center flex-shrink-0">
                <div className="flex items-center">
                    <button onClick={onBack} className="mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5 text-gray-500" />
                    </button>
                    <h1 className="text-lg font-bold text-gray-800">範疇一 & 二盤查 (Scope 1 & 2)</h1>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                    {PHASES.map(p => {
                        const isActive = currentPhase === p.id;
                        return (
                            <button
                                key={p.id}
                                onClick={() => setCurrentPhase(p.id)}
                                className={`flex items-center px-4 py-1.5 rounded-md text-sm font-medium transition-all ${isActive ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                <p.icon className={`w-4 h-4 mr-2 ${isActive ? 'text-blue-500' : 'text-gray-400'}`} />
                                {p.label}
                            </button>
                        );
                    })}
                </div>

                {/* Placeholder for Actions */}
                <div className="w-24"></div>
            </div>

            <div className="flex-1 overflow-hidden relative">
                {renderCombinedContent()}
            </div>
        </div>
    );
};
