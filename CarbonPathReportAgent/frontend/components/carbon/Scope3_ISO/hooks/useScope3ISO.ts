import { useState, useCallback, useEffect } from 'react';
import { scope3ISOService, Scope3ISOContext, ISOCategoryAssessment, SignificanceCriteria } from '../../../../../backend/src/services/carbon/Scope3ISOService';
import { useModuleContext } from '../../../../context/ModuleContext';

export const useScope3ISO = () => {
    const { moduleData, updateModuleData } = useModuleContext();
    const [loading, setLoading] = useState(false);
    const [context, setContext] = useState<Scope3ISOContext | null>(null);

    useEffect(() => {
        const loadContext = async () => {
            const mockProjectId = 'project-123';
            setLoading(true);
            try {
                const data = await scope3ISOService.getContext(mockProjectId);
                setContext(data);
                updateModuleData(data);
            } catch (error) {
                console.error("Failed to load ISO context", error);
            } finally {
                setLoading(false);
            }
        };

        if (!context) {
            loadContext();
        }
    }, []);

    const updateCriteria = useCallback(async (newCriteria: SignificanceCriteria) => {
        if (!context) return;
        setLoading(true);
        try {
            // Recalculate all scores based on new weights
            const updatedMatrix = await scope3ISOService.calculateSignificance('project-123', context.significanceMatrix, newCriteria);
            const newContext = { ...context, criteria: newCriteria, significanceMatrix: updatedMatrix };
            setContext(newContext);
            updateModuleData(newContext);
        } finally {
            setLoading(false);
        }
    }, [context, updateModuleData]);

    const updateCategoryScore = useCallback(async (isoCategory: string, scores: { scale: number; influence: number; risk: number; stakeholder: number }) => {
        if (!context) return;

        // Optimistic update locally first
        const updatedMatrix = context.significanceMatrix.map(item => {
            if (item.isoCategory === isoCategory) {
                // Calculate weighted score locally for instant feedback
                const wScore = (scores.scale * context.criteria.scaleWeight +
                    scores.influence * context.criteria.influenceWeight +
                    scores.risk * context.criteria.riskWeight +
                    scores.stakeholder * context.criteria.stakeholderWeight) / 100;
                return {
                    ...item,
                    scores,
                    weightedScore: parseFloat(wScore.toFixed(2)),
                    isSignificant: wScore >= context.threshold
                };
            }
            return item;
        });

        const newContext = { ...context, significanceMatrix: updatedMatrix };
        setContext(newContext);
        updateModuleData(newContext);

        // Async sync with backend calculation to be safe
        scope3ISOService.calculateSignificance('project-123', updatedMatrix, context.criteria).then(finalMatrix => {
            setContext(prev => prev ? { ...prev, significanceMatrix: finalMatrix } : null);
        });

    }, [context, updateModuleData]);

    return {
        context,
        loading,
        updateCriteria,
        updateCategoryScore
    };
};
