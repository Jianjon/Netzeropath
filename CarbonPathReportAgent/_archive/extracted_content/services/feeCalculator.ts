import { FeePathwayPoint, Industry, FeeProjectionPoint, FeeBreakdown, PathwayPoint } from '../types';
import { CARBON_FEE_THRESHOLD } from '../constants';

const RATE_NO_ACTION = 300;
const RATE_GENERAL = 100;
const RATE_BENCHMARK = 50;
const HIGH_LEAKAGE_DISCOUNT = 0.2;

export const HIGH_LEAKAGE_INDUSTRIES = [Industry.HIGH_LEAKAGE_OTHER];

const calculateAnnualFee = (emissions: number, isHighLeakage: boolean): FeeBreakdown => {
    // If emissions are at or below the threshold, all fees are zero for all industries.
    if (emissions <= CARBON_FEE_THRESHOLD) {
        return { noAction: 0, generalPathway: 0, advancedBenchmark: 0, highLeakage: 0 };
    }

    const taxableEmissionsAfterK = emissions - CARBON_FEE_THRESHOLD;

    const fees: FeeBreakdown = {
        noAction: taxableEmissionsAfterK * RATE_NO_ACTION,
        generalPathway: taxableEmissionsAfterK * RATE_GENERAL,
        advancedBenchmark: taxableEmissionsAfterK * RATE_BENCHMARK,
        // The high leakage penalty is calculated on total emissions, without the 25k deduction.
        highLeakage: isHighLeakage ? (emissions * RATE_NO_ACTION * HIGH_LEAKAGE_DISCOUNT) : 0, 
    };
    
    return fees;
};

export const generateFeeProjections = ({
    userPathway,
    industry,
}: {
    userPathway: FeePathwayPoint[];
    industry: Industry;
}): FeeProjectionPoint[] => {
    const isHighLeakage = HIGH_LEAKAGE_INDUSTRIES.includes(industry);

    if (!userPathway || userPathway.length === 0) return [];
    
    // The "noAction" cost should be a flat line based on the starting year's emissions.
    const referenceEmissions = userPathway[0]?.emissions ?? 0;
    const referenceFeePayload = calculateAnnualFee(referenceEmissions, isHighLeakage);
    const costOfInaction = isHighLeakage ? referenceFeePayload.highLeakage : referenceFeePayload.noAction;

    const feeProjections: FeeProjectionPoint[] = userPathway.map(point => {
        const pathwayFees = calculateAnnualFee(point.emissions, isHighLeakage);
        
        return {
            year: point.year,
            emissions: point.emissions,
            fees: {
                ...pathwayFees,
                noAction: costOfInaction, // Override noAction to be the baseline cost
            }
        };
    });

    return feeProjections;
};

const performComplianceCheck = (
    userPathway: FeePathwayPoint[],
    emissions2021: number,
    reductionRate: number
): { compliant: boolean; requiredPathway: FeePathwayPoint[], target2030: number } => {
    const BASE_YEAR = 2021;
    const TARGET_YEAR = 2030;

    const target2030Emissions = emissions2021 * (1 - reductionRate);
    const totalYears = TARGET_YEAR - BASE_YEAR;
    const annualReduction = totalYears > 0 ? (emissions2021 - target2030Emissions) / totalYears : 0;

    const requiredPathway: FeePathwayPoint[] = Array.from({ length: totalYears + 1 }, (_, i) => {
        const year = BASE_YEAR + i;
        const emissions = emissions2021 - (annualReduction * i);
        return { year, emissions: Math.max(0, emissions) };
    });

    const userPathwayMap = new Map(userPathway.map(p => [p.year, p.emissions]));

    // Check every year in the required pathway against the user's pathway
    for (const requiredPoint of requiredPathway) {
        // We only care about years starting from the user's pathway start year.
        if (userPathway.length > 0 && requiredPoint.year < userPathway[0].year) {
            continue;
        }

        const userEmissions = userPathwayMap.get(requiredPoint.year);
        
        // If the user pathway has data for this year, check compliance.
        if (userEmissions !== undefined) {
            if (userEmissions > requiredPoint.emissions) {
                // If any year is not compliant, the entire pathway is not compliant for the summary message.
                return { compliant: false, requiredPathway, target2030: target2030Emissions };
            }
        }
    }

    // If all checked years are compliant
    return { compliant: true, requiredPathway, target2030: target2030Emissions };
};


export const checkVoluntaryReductionCompliance = (
    userPathway: FeePathwayPoint[], 
    industry: Industry,
    emissions2021: number
): { compliant: boolean; requiredPathway: FeePathwayPoint[], target2030: number } => {
    if (emissions2021 <= 0 || !userPathway || userPathway.length === 0) {
        return { compliant: false, requiredPathway: [], target2030: 0 };
    }

    const VOLUNTARY_TARGETS: Partial<Record<Industry, number>> = {
        [Industry.STEEL]: 0.252,
        [Industry.CEMENT]: 0.223,
    };
    const DEFAULT_TARGET = 0.42;
    const reductionRate = VOLUNTARY_TARGETS[industry] || DEFAULT_TARGET;

    return performComplianceCheck(userPathway, emissions2021, reductionRate);
};

export const checkBenchmarkCompliance = (
    userPathway: FeePathwayPoint[],
    industry: Industry,
    emissions2021: number
): { compliant: boolean; requiredPathway: FeePathwayPoint[], target2030: number } => {
     if (emissions2021 <= 0 || !userPathway || userPathway.length === 0) {
        return { compliant: false, requiredPathway: [], target2030: 0 };
    }

    const VOLUNTARY_TARGETS: Partial<Record<Industry, number>> = {
        [Industry.STEEL]: 0.252,
        [Industry.CEMENT]: 0.223,
    };
    const DEFAULT_TARGET = 0.42;
    // Benchmark targets are stricter, e.g., an additional 10% reduction.
    const BENCHMARK_ADDITIONAL_REDUCTION = 0.10;

    const voluntaryReductionRate = VOLUNTARY_TARGETS[industry] || DEFAULT_TARGET;
    const reductionRate = Math.min(1.0, voluntaryReductionRate + BENCHMARK_ADDITIONAL_REDUCTION);

    return performComplianceCheck(userPathway, emissions2021, reductionRate);
};