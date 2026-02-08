import React, { useState, useEffect } from 'react';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';
import { ProcedureData, DEFAULT_FRAMEWORK, DEFAULT_QAQC, EmissionSourceRole } from './types';
import { ProcedureFrameworkStep } from './steps/ProcedureFramework';
import { RoleAssignmentStep } from './steps/RoleAssignment';
import { QualityControlStep } from './steps/QualityControl';
import { ManualGenerationStep } from './steps/ManualGeneration';
import { ProjectMemoryService } from '../../../services/ProjectMemoryService';
import { projectService } from '../../../services/database/projectService';

interface Props {
    onBack?: () => void;
}

export const ManagementProceduresOrchestrator: React.FC<Props> = ({ onBack }) => {
    const [step, setStep] = useState(1);
    const [data, setData] = useState<ProcedureData>({
        framework: DEFAULT_FRAMEWORK,
        roles: [],
        qaqc: DEFAULT_QAQC
    });

    // Load initial data (Simulating Agent: RoleManager analyzing Scope 1/2/3)
    useEffect(() => {
        const loadData = async () => {
            const activeProject = await projectService.getActiveProject();
            if (!activeProject) return;

            // Fetch Project Memory Data
            const carbonData = await ProjectMemoryService.getCarbonData(activeProject.id);

            if (data.roles.length === 0) {
                const detectedSources: EmissionSourceRole[] = [];

                // 1. Map Scope 1 Sources
                carbonData?.scope1?.entries.forEach(e => {
                    detectedSources.push({
                        id: e.id,
                        sourceName: e.source,
                        scope: 'Scope 1',
                        category: e.category,
                        dataProvider: '營運數據 (燃料單/冷媒)',
                        frequency: 'Monthly',
                        responsibleDept: '總務部',
                        recordMethod: '紙本/數位化',
                        methodology: 'Activity-based' // Default for Scope 1
                    });
                });

                // 2. Map Scope 2 Sources
                carbonData?.scope2?.entries.forEach(e => {
                    detectedSources.push({
                        id: e.id,
                        sourceName: e.source,
                        scope: 'Scope 2',
                        category: '外購電力',
                        dataProvider: '電費單',
                        frequency: 'Monthly',
                        responsibleDept: '總務部',
                        recordMethod: 'ERP/電號管理',
                        methodology: 'Activity-based'
                    });
                });

                // 3. Map Scope 3 Sources (with Grouping Logic)
                // In reality, we might have 100+ entries. We group them by Category.
                const scope3Entries = carbonData?.scope3?.entries || [];
                const catMap = new Map<string, boolean>();

                scope3Entries.forEach(e => {
                    // Check if we should create a Group Entry for this category
                    if (!catMap.has(e.categoryId)) {
                        // Find category name (mock lookup, real app should look up in categories list)
                        const catName = e.categoryId === 'cat1' ? '購買之商品與服務' :
                            e.categoryId === 'cat6' ? '商務差旅' :
                                e.categoryId === 'cat7' ? '員工通勤' : e.categoryId;

                        detectedSources.push({
                            id: `group-${e.categoryId}`,
                            sourceName: `[彙總] ${catName} (共 ${scope3Entries.filter(i => i.categoryId === e.categoryId).length} 筆)`,
                            scope: 'Scope 3',
                            category: catName,
                            dataProvider: 'ERP/供應商數據/AI推估',
                            frequency: 'Monthly',
                            responsibleDept: '採購部/相關部門', // Default guess
                            recordMethod: '數位平台匯入',
                            isGroup: true,
                            methodology: 'Hybrid-method' // Scope 3 is usually hybrid
                        });
                        catMap.set(e.categoryId, true);
                    }
                });

                // If still empty (no project data), fall back to mock
                if (detectedSources.length === 0) {
                    detectedSources.push(
                        { id: '1', sourceName: '公務車 (Toyota Altis)', scope: 'Scope 1', category: '移動燃燒', dataProvider: '加油發票', frequency: 'Monthly', responsibleDept: '總務部', recordMethod: 'Excel' },
                        { id: '3', sourceName: '外購電力 (台電)', scope: 'Scope 2', category: '能源間接', dataProvider: '電費單', frequency: 'Monthly', responsibleDept: '總務部', recordMethod: 'ERP' },
                        { id: 'group-cat1', sourceName: '[彙總] 購買之商品與服務 (AI 識別)', scope: 'Scope 3', category: 'Category 1', dataProvider: 'ERP/供應商', frequency: 'Monthly', responsibleDept: '採購部', recordMethod: '數位匯入', isGroup: true, methodology: 'Spend-based' }
                    );
                }

                setData(prev => ({ ...prev, roles: detectedSources }));
            }
        };
        loadData();
    }, []);

    const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const renderStep = () => {
        switch (step) {
            case 1:
                return <ProcedureFrameworkStep data={data.framework} onUpdate={f => setData({ ...data, framework: f })} onNext={nextStep} />;
            case 2:
                return <RoleAssignmentStep roles={data.roles} onUpdate={r => setData({ ...data, roles: r })} onNext={nextStep} onBack={prevStep} />;
            case 3:
                return <QualityControlStep data={data.qaqc} onUpdate={q => setData({ ...data, qaqc: q })} onNext={nextStep} onBack={prevStep} />;
            case 4:
                return <ManualGenerationStep data={data} onBack={prevStep} />;
            default:
                return null;
        }
    };

    // AI Context Data
    const contextData = {
        step,
        framework: data.framework,
        rolesCount: data.roles.length,
        qaqc: data.qaqc
    };

    return (
        <BaseModuleWrapper
            moduleId="CARBON_MANAGEMENT_PROCEDURES"
            moduleName="盤查管理程序"
            initialData={contextData}
        >
            <div className="h-full">
                {/* Progress Indicator */}
                <div className="mb-8 max-w-4xl mx-auto">
                    <div className="flex items-center justify-between text-sm font-medium text-gray-500 mb-2">
                        <span>Step {step} of 4</span>
                        <span>{Math.round((step / 4) * 100)}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-purple-600 transition-all duration-500 ease-out"
                            style={{ width: `${(step / 4) * 100}%` }}
                        />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-400">
                        <span className={step >= 1 ? 'text-purple-600 font-bold' : ''}>程序架構</span>
                        <span className={step >= 2 ? 'text-purple-600 font-bold' : ''}>權責設定</span>
                        <span className={step >= 3 ? 'text-purple-600 font-bold' : ''}>品質規範</span>
                        <span className={step >= 4 ? 'text-purple-600 font-bold' : ''}>程序書生成</span>
                    </div>
                </div>

                <div className="max-w-5xl mx-auto pb-20">
                    {renderStep()}
                </div>
            </div>
        </BaseModuleWrapper>
    );
};
