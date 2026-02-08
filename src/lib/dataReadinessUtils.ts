/**
 * Data Readiness Validation Utilities
 * 
 * Validates that required upstream data is populated before module transition.
 * Provides data readiness scoring for module navigation indicators.
 */

import type { SharedContext } from '@/stores/projectStore';
import type { ModuleId } from '@/types';

// ============================================================================
// Module Data Requirements
// ============================================================================

export interface DataRequirement {
    field: string;
    label: string;
    labelTW: string;
    required: boolean;
    validator: (ctx: SharedContext) => boolean;
}

export interface ModuleDataRequirements {
    moduleId: ModuleId;
    dependencies: ModuleId[];
    requirements: DataRequirement[];
}

// M0 → M1: SASB needs company profile
const m1Requirements: DataRequirement[] = [
    {
        field: 'companyProfile',
        label: 'Company Profile',
        labelTW: '公司輪廓',
        required: true,
        validator: (ctx) => !!ctx.companyProfile?.basicInfo?.name
    },
    {
        field: 'sasbClassification',
        label: 'SASB Classification',
        labelTW: 'SASB 產業分類',
        required: true,
        validator: (ctx) => !!ctx.sasbClassification?.industryCode
    }
];

// M1 → M2: S1 needs SASB topics
const m2Requirements: DataRequirement[] = [
    {
        field: 'materialTopics',
        label: 'Material Topics',
        labelTW: '重大議題',
        required: true,
        validator: (ctx) => (ctx.materialTopics?.length ?? 0) > 0
    },
    {
        field: 'sasbDisclosures',
        label: 'SASB Disclosures',
        labelTW: 'SASB 揭露',
        required: false,
        validator: (ctx) => Object.keys(ctx.sasbDisclosures ?? {}).length > 0
    }
];

// M2 → M3: TCFD needs S1 governance
const m3Requirements: DataRequirement[] = [
    {
        field: 's1Disclosure.governance',
        label: 'S1 Governance',
        labelTW: 'S1 治理揭露',
        required: true,
        validator: (ctx) => !!ctx.s1Disclosure?.governance?.governanceBody
    },
    {
        field: 'companyProfile.operationalInfo',
        label: 'Operational Info',
        labelTW: '營運資訊',
        required: true,
        validator: (ctx) => (ctx.companyProfile?.operationalInfo?.productLines?.length ?? 0) > 0
    }
];

// M3.5 → M4: TNFD needs TCFD risks (Climate-Nature Nexus)
const m3_5Requirements: DataRequirement[] = [
    {
        field: 'identifiedRisks',
        label: 'TCFD Risks',
        labelTW: 'TCFD 氣候風險',
        required: true,
        validator: (ctx) => (ctx.identifiedRisks?.length ?? 0) > 0
    }
];

// M3 → M4: S2 needs TCFD risks
const m4Requirements: DataRequirement[] = [
    {
        field: 'identifiedRisks',
        label: 'Identified Risks',
        labelTW: '已識別風險',
        required: true,
        validator: (ctx) => (ctx.identifiedRisks?.length ?? 0) > 0
    },
    {
        field: 'scenarioAnalyses',
        label: 'Scenario Analyses',
        labelTW: '情境分析',
        required: false,
        validator: (ctx) => (ctx.scenarioAnalyses?.length ?? 0) > 0
    },
    {
        field: 'companyFinancials',
        label: 'Company Financials',
        labelTW: '財務數據',
        required: false,
        validator: (ctx) => !!ctx.companyFinancials?.revenue
    }
];

export const MODULE_DATA_REQUIREMENTS: Record<ModuleId, ModuleDataRequirements> = {
    'company-profile': {
        moduleId: 'company-profile',
        dependencies: [],
        requirements: [] // M0 is the entry point
    },
    'sasb': {
        moduleId: 'sasb',
        dependencies: ['company-profile'],
        requirements: m1Requirements
    },
    's1': {
        moduleId: 's1',
        dependencies: ['sasb'],
        requirements: m2Requirements
    },
    'tcfd': {
        moduleId: 'tcfd',
        dependencies: ['s1'],
        requirements: m3Requirements
    },
    'tnfd': {
        moduleId: 'tnfd',
        dependencies: ['tcfd'], // TNFD relies on TCFD data
        requirements: m3_5Requirements
    },
    's2': {
        moduleId: 's2',
        dependencies: ['tcfd'],
        requirements: m4Requirements
    }
};

// ============================================================================
// Validation Functions
// ============================================================================

export interface DataReadinessResult {
    moduleId: ModuleId;
    isReady: boolean;
    readinessScore: number; // 0-100
    missingRequired: DataRequirement[];
    missingOptional: DataRequirement[];
    populatedFields: DataRequirement[];
}

/**
 * Validate data readiness for a specific module
 */
export function validateModuleReadiness(
    moduleId: ModuleId,
    sharedContext: SharedContext
): DataReadinessResult {
    const reqs = MODULE_DATA_REQUIREMENTS[moduleId];
    // Safety check for undefined module requirements
    if (!reqs) {
        console.warn(`No requirements defined for module: ${moduleId}`);
        return {
            moduleId,
            isReady: false,
            readinessScore: 0,
            missingRequired: [],
            missingOptional: [],
            populatedFields: []
        };
    }

    const missingRequired: DataRequirement[] = [];
    const missingOptional: DataRequirement[] = [];
    const populatedFields: DataRequirement[] = [];

    for (const req of reqs.requirements) {
        const isPopulated = req.validator(sharedContext);
        if (isPopulated) {
            populatedFields.push(req);
        } else if (req.required) {
            missingRequired.push(req);
        } else {
            missingOptional.push(req);
        }
    }

    const totalRequired = reqs.requirements.filter(r => r.required).length;
    const populatedRequired = populatedFields.filter(r => r.required).length;

    // Score: 100% required fields + bonus for optional
    const requiredScore = totalRequired > 0 ? (populatedRequired / totalRequired) * 80 : 80;
    const optionalScore = (populatedFields.length - populatedRequired) / Math.max(1, reqs.requirements.length - totalRequired) * 20;

    return {
        moduleId,
        isReady: missingRequired.length === 0,
        readinessScore: Math.round(requiredScore + optionalScore),
        missingRequired,
        missingOptional,
        populatedFields
    };
}

/**
 * Get data readiness for all modules
 */
export function getAllModulesReadiness(sharedContext: SharedContext): Record<ModuleId, DataReadinessResult> {
    const moduleIds: ModuleId[] = ['company-profile', 'sasb', 's1', 'tcfd', 'tnfd', 's2'];
    const results: Partial<Record<ModuleId, DataReadinessResult>> = {};

    for (const moduleId of moduleIds) {
        results[moduleId] = validateModuleReadiness(moduleId, sharedContext);
    }

    return results as Record<ModuleId, DataReadinessResult>;
}

/**
 * Check if module can be started based on upstream dependencies
 */
export function canStartModule(
    moduleId: ModuleId,
    sharedContext: SharedContext
): { canStart: boolean; blockedBy: ModuleId[] } {
    const reqs = MODULE_DATA_REQUIREMENTS[moduleId];
    const blockedBy: ModuleId[] = [];

    for (const depId of reqs.dependencies) {
        const depResult = validateModuleReadiness(depId, sharedContext);
        if (!depResult.isReady) {
            blockedBy.push(depId);
        }
    }

    return {
        canStart: blockedBy.length === 0,
        blockedBy
    };
}
