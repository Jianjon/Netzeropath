import { InputData, MidTermTargetType, PathwayPoint, ReductionModel, RenewableTargetModel } from '../types';

const getRenewablePercentage = (model: RenewableTargetModel | '', customPercentage: number): number => {
    if (!model) return 0;
    switch(model) {
        case RenewableTargetModel.RE100: return 100;
        case RenewableTargetModel.RE50: return 50;
        case RenewableTargetModel.RE30: return 30;
        case RenewableTargetModel.FIT55: return 55; // Simplified as 55% renewable electricity target
        case RenewableTargetModel.CUSTOM: return customPercentage;
        default: return 0;
    }
}

export const calculatePathway = (data: InputData): PathwayPoint[] => {
  const { 
    scope1, scope2, baseYear, targetYear, model, 
    finalResidualPercentage, setRenewableTarget, renewableTargetModel,
    renewableTargetYear, customRenewablePercentage,
    setMidTermTarget, midTermTargetYear, midTermReductionPercentage,
    midTermTargetType, midTermAnnualReductionRate
  } = data;
  
  const baseTotalEmissions = scope1 + scope2;
  const targetResidualEmissions = baseTotalEmissions * (finalResidualPercentage / 100);

  if (baseTotalEmissions <= 0 || baseYear >= targetYear) {
    return [];
  }

  const pathway: PathwayPoint[] = [{
    year: baseYear,
    scope1Emissions: scope1,
    scope2Emissions: scope2,
    totalEmissions: baseTotalEmissions,
    reductionPercentage: 0,
  }];

  const totalYears = targetYear - baseYear;
  const renewableTargetPercentage = getRenewablePercentage(renewableTargetModel, customRenewablePercentage);

  const hasMidTermTarget = setMidTermTarget && midTermTargetYear > baseYear && midTermTargetYear < targetYear;
  
  let midTermTargetEmissions = 0;
  if (hasMidTermTarget) {
      if (midTermTargetType === MidTermTargetType.ANNUAL_RATE) {
          const annualAbsoluteReduction = baseTotalEmissions * (midTermAnnualReductionRate / 100);
          const totalYearsToMidTerm = midTermTargetYear - baseYear;
          midTermTargetEmissions = baseTotalEmissions - (annualAbsoluteReduction * totalYearsToMidTerm);
      } else { // PERCENTAGE
          midTermTargetEmissions = baseTotalEmissions * (1 - midTermReductionPercentage / 100);
      }
      // Mid term target cannot be lower than final target
      midTermTargetEmissions = Math.max(targetResidualEmissions, midTermTargetEmissions);
  }
  
  // Phase 1: Base Year -> Mid-Term Year (or Target Year if no mid-term)
  const phase1EndYear = hasMidTermTarget ? midTermTargetYear : targetYear;
  const phase1EndEmissions = hasMidTermTarget ? midTermTargetEmissions : targetResidualEmissions;
  const phase1Years = phase1EndYear - baseYear;
  const phase1Carr = (phase1Years > 0 && baseTotalEmissions > 0 && phase1EndEmissions >= 0) ? 1 - Math.pow(Math.max(0, phase1EndEmissions) / baseTotalEmissions, 1 / phase1Years) : 0;
  const phase1LinearAnnualReduction = phase1Years > 0 ? (baseTotalEmissions - phase1EndEmissions) / phase1Years : 0;

  // Phase 2: Mid-Term Year -> Target Year
  const phase2StartYear = midTermTargetYear;
  const phase2StartEmissions = midTermTargetEmissions;
  const phase2EndYear = targetYear;
  const phase2EndEmissions = targetResidualEmissions;
  const phase2Years = phase2EndYear - phase2StartYear;
  const phase2Carr = (phase2Years > 0 && phase2StartEmissions > 0 && phase2EndEmissions >= 0) ? 1 - Math.pow(Math.max(0, phase2EndEmissions) / phase2StartEmissions, 1 / phase2Years) : 0;
  const phase2LinearAnnualReduction = phase2Years > 0 ? (phase2StartEmissions - phase2EndEmissions) / phase2Years : 0;
  
  for (let i = 1; i <= totalYears; i++) {
    const currentYear = baseYear + i;
    const prevPoint = pathway[i - 1];
    let targetTotalEmissionsForThisYear = 0;
    
    // Step 1: Determine the target TOTAL emissions for the current year based on the main model
    switch(model) {
      case ReductionModel.LINEAR: {
        const reductionForThisYear = (hasMidTermTarget && currentYear > midTermTargetYear)
          ? phase2LinearAnnualReduction
          : phase1LinearAnnualReduction;
        targetTotalEmissionsForThisYear = prevPoint.totalEmissions - reductionForThisYear;
        break;
      }
      case ReductionModel.COMPOUNDED: {
        const applicableCarr = (hasMidTermTarget && currentYear > midTermTargetYear) ? phase2Carr : phase1Carr;
        const reductionForThisYear = prevPoint.totalEmissions * applicableCarr;
        targetTotalEmissionsForThisYear = prevPoint.totalEmissions - reductionForThisYear;
        break;
      }
      case ReductionModel.TW_GOV: {
        const emissions_2025_target = baseTotalEmissions * (1 - 0.10);
        const emissions_2030_target = baseTotalEmissions * (1 - 0.28);
        if (currentYear <= 2025 && baseYear < 2025) {
            const progress = (currentYear - baseYear) / (2025 - baseYear);
            targetTotalEmissionsForThisYear = baseTotalEmissions - (baseTotalEmissions - emissions_2025_target) * progress;
        } else if (currentYear <= 2030 && baseYear < 2030) {
            const phaseStartYear = Math.max(baseYear, 2025);
            const phaseStartEmissions = (baseYear < 2025) ? emissions_2025_target : baseTotalEmissions;
            const phaseDuration = 2030 - phaseStartYear;
            const progress = phaseDuration > 0 ? (currentYear - phaseStartYear) / phaseDuration : 1;
            targetTotalEmissionsForThisYear = phaseStartEmissions - (phaseStartEmissions - emissions_2030_target) * progress;
        } else {
            const phaseStartYear = Math.max(baseYear, 2030);
            const phaseStartEmissions = (baseYear >= 2030) ? baseTotalEmissions : emissions_2030_target;
            const phaseDuration = targetYear - phaseStartYear;
            const progress = phaseDuration > 0 ? (currentYear - phaseStartYear) / phaseDuration : 1;
            targetTotalEmissionsForThisYear = phaseStartEmissions - (phaseStartEmissions - targetResidualEmissions) * progress;
        }
        break;
      }
    }
    
    // Step 2: Adjust target for mid-term and final goals to prevent over/undershooting
    if (hasMidTermTarget && currentYear === midTermTargetYear) {
      targetTotalEmissionsForThisYear = midTermTargetEmissions;
    } else if (targetTotalEmissionsForThisYear < targetResidualEmissions) {
      targetTotalEmissionsForThisYear = targetResidualEmissions;
    }

    let newScope1: number;
    let newScope2: number;

    // Step 3: Distribute total emissions into Scope 1 & 2 based on strategy
    const prevTotal = prevPoint.totalEmissions > 0 ? prevPoint.totalEmissions : 1;
    const s1Proportion = prevPoint.scope1Emissions / prevTotal;
    const proportionalNewScope2 = targetTotalEmissionsForThisYear * (1 - s1Proportion);

    if (setRenewableTarget && renewableTargetPercentage > 0 && renewableTargetYear >= baseYear) {
      // Strategy: Renewable target acts as a "floor" for Scope 2 reduction, but Scope 2
      // will reduce even more if the overall model requires it (proportional reduction).
      
      // Calculate the Scope 2 target driven by the renewable plan.
      const renewablePlanDuration = renewableTargetYear - baseYear;
      const progress = renewablePlanDuration > 0 ? Math.min(1, (currentYear - baseYear) / renewablePlanDuration) : (currentYear >= renewableTargetYear ? 1 : 0);
      const currentAdoptionRate = (renewableTargetPercentage / 100) * progress;
      const renewableDrivenScope2 = scope2 * (1 - currentAdoptionRate);
      
      // The target for Scope 2 is the more aggressive (lower) of the two plans.
      // This ensures Scope 2 continues to decrease even after the renewable target year is met.
      newScope2 = Math.min(proportionalNewScope2, renewableDrivenScope2);

      // Protection mechanism: Ensure Scope 1 does not increase.
      // This is the minimum value Scope 2 can be without forcing Scope 1 to go up.
      const minScope2ToPreventS1Increase = targetTotalEmissionsForThisYear - prevPoint.scope1Emissions;
      
      // The final Scope 2 must respect this floor.
      newScope2 = Math.max(newScope2, minScope2ToPreventS1Increase);
      
      // Scope 1 is the remainder.
      newScope1 = targetTotalEmissionsForThisYear - newScope2;
    } else {
      // No renewable strategy, just use proportional reduction.
      const proportionalNewScope1 = targetTotalEmissionsForThisYear * s1Proportion;
      newScope1 = proportionalNewScope1;
      newScope2 = proportionalNewScope2;
    }

    // Step 4: Finalize values, ensuring no negative emissions.
    newScope1 = Math.max(0, newScope1);
    newScope2 = Math.max(0, newScope2);
    
    const newTotalEmissions = newScope1 + newScope2;
    const reductionPercentage = baseTotalEmissions > 0 ? ((baseTotalEmissions - newTotalEmissions) / baseTotalEmissions) * 100 : 0;

    pathway.push({ 
      year: currentYear, 
      scope1Emissions: newScope1, 
      scope2Emissions: newScope2, 
      totalEmissions: newTotalEmissions, 
      reductionPercentage 
    });
  }

  return pathway;
};