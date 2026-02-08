import React, { useState } from 'react';
import { BoundarySettings } from './types';
import { BoundarySetting } from './steps/BoundarySetting';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';

interface Props {
    onNext?: () => void;
}

export const Scope12Plan: React.FC<Props> = ({ onNext }) => {
    const [boundary, setBoundary] = useState<BoundarySettings>({
        organizationBoundary: 'Operational Control',
        operationalBoundary: ['Scope 1', 'Scope 2']
    });

    // Context for AI
    const contextData = {
        phase: 'Plan',
        boundary
    };

    return (
        <BaseModuleWrapper
            moduleId="CARBON_SCOPE_1_2"
            moduleName="範疇一 & 二盤查 - 規劃階段"
            initialData={contextData}
        >
            <div className="max-w-4xl mx-auto pb-20">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">規劃 (Plan)</h2>
                    <p className="text-gray-600">設定組織邊界與營運邊界，確立盤查基礎。</p>
                </div>

                <BoundarySetting
                    data={boundary}
                    onUpdate={setBoundary}
                    onNext={onNext || (() => { })}
                />
            </div>
        </BaseModuleWrapper>
    );
};
