import React from 'react';
import { QualityCheck } from './steps/QualityCheck';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';
import { EmissionSource, ActivityData } from './types';

export const Scope12Check: React.FC = () => {
    // Mock Data for demonstration (In real app, fetch from Context/API)
    const mockSources: EmissionSource[] = [
        { id: '1', name: '一號鍋爐', scope: 'Scope 1', category: 'Stationary Combustion' },
        { id: '2', name: '公務車', scope: 'Scope 1', category: 'Mobile Combustion' },
        { id: '3', name: '台北總部用電', scope: 'Scope 2', category: 'Purchased Electricity' }
    ];

    const mockData: ActivityData[] = [
        { id: 'd1', sourceId: '1', date: '2023', value: 1000, unit: 'L', totalEmissions: 2606, emissionFactor: 2.606 },
        // Missing data for source 2
        { id: 'd3', sourceId: '3', date: '2023', value: 50000, unit: 'kWh', totalEmissions: 24750, emissionFactor: 0.495 }
    ];

    const contextData = {
        phase: 'Check',
        status: 'In Progress'
    };

    return (
        <BaseModuleWrapper
            moduleId="CARBON_SCOPE_1_2"
            moduleName="範疇一 & 二盤查 - 查核階段"
            initialData={contextData}
        >
            <div className="max-w-4xl mx-auto pb-20">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">查核 (Check)</h2>
                    <p className="text-gray-600">執行數據品質管理 (QA/QC) 與不確定性分析。</p>
                </div>

                <QualityCheck sources={mockSources} data={mockData} />
            </div>
        </BaseModuleWrapper>
    );
};
