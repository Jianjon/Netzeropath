import React, { useState, useEffect } from 'react';
import { BoundarySettings, OrgEntity, Facility, ResponsibilityRule } from './types';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';
import { OrganizationalBoundary } from './steps/plan/OrganizationalBoundary';
import { FacilityBoundary } from './steps/plan/FacilityBoundary';
import { ResponsibilityMatrix } from './steps/plan/ResponsibilityMatrix';
import { BoundaryJustification } from './steps/plan/BoundaryJustification';
import { Check, User, Map, Table, FileText } from 'lucide-react';
import { EnhancedCompanyProfileService } from '../../../services/EnhancedCompanyProfileService';

interface Props {
    onNext?: () => void;
}

const STEPS = [
    { id: 1, label: '組織邊界', icon: User },
    { id: 2, label: '營運場址', icon: Map },
    { id: 3, label: '責任矩陣', icon: Table },
    { id: 4, label: '邊界說明書', icon: FileText },
];

export const Scope12Plan: React.FC<Props> = ({ onNext }) => {
    const [activeStep, setActiveStep] = useState(1);

    // Consolidated State
    const [settings, setSettings] = useState<BoundarySettings>({
        organizationBoundary: 'Operational Control', // Default
        operationalBoundary: ['Scope 1', 'Scope 2'],
        orgChart: [],
        facilities: [],
        responsibilityMatrix: []
    });

    // Load Project Data
    useEffect(() => {
        const profile = EnhancedCompanyProfileService.getActiveProfile();
        if (profile) {
            setSettings(prev => {
                // Only pre-fill if empty to avoid overwriting user edits
                const newOrgChart: OrgEntity[] = prev.orgChart?.length ? prev.orgChart : [
                    // Always include HQ
                    {
                        id: 'hq',
                        name: profile.companyName,
                        type: 'HQ',
                        equityShare: 100,
                        controlType: 'Operational',
                        included: true
                    },
                    ...(profile.subsidiaries || []).map((sub, idx) => ({
                        id: `sub-${idx}`,
                        name: sub.name,
                        type: 'Subsidiary' as 'Subsidiary', // Explicit cast
                        equityShare: sub.ownership,
                        controlType: (sub.ownership > 50 ? 'Operational' : 'Financial') as 'Operational' | 'Financial',
                        included: sub.ownership > 50
                    }))
                ];

                const newFacilities: Facility[] = prev.facilities?.length ? prev.facilities : [
                    ...(profile.facilities || []).map((fac, idx) => ({
                        id: `fac-${idx}`,
                        name: fac.description || `${fac.location} ${fac.type}`,
                        location: fac.location,
                        type: 'Owned' as 'Owned',
                        area: 0,
                        employees: 0,
                        orgEntityId: 'hq'
                    })),
                    ...(profile.locations || []).map((loc, idx) => ({
                        id: `loc-${idx}`,
                        name: `${loc.city} ${loc.type}`,
                        location: `${loc.country}, ${loc.city}`,
                        type: 'Owned' as 'Owned',
                        area: 0,
                        employees: 0,
                        orgEntityId: 'hq'
                    }))
                ]; // De-duplicate logic might be needed if facilities and locations overlap, but keeping simple

                return {
                    ...prev,
                    orgChart: newOrgChart,
                    facilities: newFacilities
                };
            });
        }
    }, []);

    const updateSettings = (key: keyof BoundarySettings, value: any) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const handleNext = () => {
        if (activeStep < 4) {
            setActiveStep(prev => prev + 1);
        } else {
            if (onNext) onNext();
        }
    };

    const handleBack = () => {
        if (activeStep > 1) {
            setActiveStep(prev => prev - 1);
        }
    };

    return (
        <BaseModuleWrapper
            moduleId="CARBON_SCOPE_1_2"
            moduleName="範疇一 & 二盤查 - 規劃階段 (Plan)"
            initialData={{ phase: 'Plan', step: activeStep }}
        >
            <div className="max-w-5xl mx-auto pb-20">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">規劃 (Plan)</h2>
                    <p className="text-gray-600">設定組織邊界與營運邊界，確立盤查基礎 (ISO 14064-1:2018)。</p>
                </div>

                {/* Plan Phase Stepper */}
                <div className="mb-8 overflow-x-auto">
                    <div className="flex items-center justify-between min-w-[600px] px-4">
                        {STEPS.map((step, index) => {
                            const isCompleted = activeStep > step.id;
                            const isCurrent = activeStep === step.id;
                            const Icon = step.icon;

                            return (
                                <React.Fragment key={step.id}>
                                    <div className="flex flex-col items-center relative z-10">
                                        <div
                                            className={`
                                                w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white
                                                ${isCompleted || isCurrent ? 'text-blue-600 border-2 border-blue-600' : 'text-gray-400 border-2 border-gray-300'}
                                                ${isCompleted ? 'bg-blue-600 !text-white !border-blue-600' : ''}
                                            `}
                                        >
                                            {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                                        </div>
                                        <span className={`text-xs font-bold mt-2 ${isCurrent ? 'text-blue-800' : 'text-gray-500'}`}>
                                            {step.label}
                                        </span>
                                    </div>
                                    {index < STEPS.length - 1 && (
                                        <div className={`flex-1 h-0.5 mx-4 ${activeStep > step.id ? 'bg-blue-500' : 'bg-gray-200'}`} />
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </div>
                </div>

                {/* Step Content */}
                <div className="mt-6">
                    {activeStep === 1 && (
                        <OrganizationalBoundary
                            data={settings.orgChart || []}
                            onUpdate={(val) => updateSettings('orgChart', val)}
                            onNext={handleNext}
                        />
                    )}
                    {activeStep === 2 && (
                        <FacilityBoundary
                            data={settings.facilities || []}
                            orgEntities={settings.orgChart || []}
                            onUpdate={(val) => updateSettings('facilities', val)}
                            onBack={handleBack}
                            onNext={handleNext}
                        />
                    )}
                    {activeStep === 3 && (
                        <ResponsibilityMatrix
                            data={settings.responsibilityMatrix || []}
                            onUpdate={(val) => updateSettings('responsibilityMatrix', val)}
                            onBack={handleBack}
                            onNext={handleNext}
                        />
                    )}
                    {activeStep === 4 && (
                        <BoundaryJustification
                            settings={settings}
                            onComplete={handleNext}
                            onBack={handleBack}
                        />
                    )}
                </div>
            </div>
        </BaseModuleWrapper>
    );
};
