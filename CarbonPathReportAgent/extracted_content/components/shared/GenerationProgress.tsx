import React from 'react';

interface GenerationProgressProps {
    currentStep: 'idle' | 'retrieving' | 'generating' | 'indexing' | 'complete';
}

export const GenerationProgress: React.FC<GenerationProgressProps> = ({ currentStep }) => {
    const steps = [
        { id: 'retrieving', label: '讀取上下文', icon: '🔍', description: 'Reading Governance Structure...' },
        { id: 'generating', label: 'AI 思考中', icon: '🧠', description: 'Identifying Risks & Opportunities...' },
        { id: 'indexing', label: '建立索引', icon: '💾', description: 'Saving to Knowledge Base...' },
    ];

    const getCurrentStepIndex = () => {
        switch (currentStep) {
            case 'retrieving': return 0;
            case 'generating': return 1;
            case 'indexing': return 2;
            case 'complete': return 3;
            default: return -1;
        }
    };

    const currentIndex = getCurrentStepIndex();

    if (currentStep === 'idle' || currentStep === 'complete') return null;

    return (
        <div className="bg-white rounded-lg border border-blue-100 p-6 shadow-sm">
            <div className="space-y-6">
                {steps.map((step, index) => {
                    const isActive = index === currentIndex;
                    const isCompleted = index < currentIndex;
                    const isPending = index > currentIndex;

                    return (
                        <div key={step.id} className={`flex items-center gap-4 ${isPending ? 'opacity-40' : 'opacity-100'}`}>
                            {/* Icon Circle */}
                            <div className={`
                                w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all duration-300
                                ${isActive ? 'bg-blue-100 text-blue-600 scale-110 ring-2 ring-blue-200' : ''}
                                ${isCompleted ? 'bg-green-100 text-green-600' : ''}
                                ${isPending ? 'bg-gray-100 text-gray-400' : ''}
                            `}>
                                {isCompleted ? '✓' : step.icon}
                            </div>

                            {/* Text Content */}
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <h4 className={`font-medium ${isActive ? 'text-blue-900' : 'text-gray-700'}`}>
                                        {step.label}
                                    </h4>
                                    {isActive && (
                                        <span className="text-xs text-blue-600 animate-pulse font-medium">Processing...</span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-500">{step.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
