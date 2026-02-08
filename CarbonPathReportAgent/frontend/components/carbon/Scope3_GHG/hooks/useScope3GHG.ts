import { useState, useCallback, useEffect } from 'react';
import { scope3GHGService, Scope3GHGContext, GHGCategoryStatus } from '../../../../../backend/src/services/carbon/Scope3GHGService';
import { useModuleContext } from '../../../../context/ModuleContext';

export const useScope3GHG = () => {
    const { moduleData, updateModuleData } = useModuleContext();
    const [loading, setLoading] = useState(false);
    const [context, setContext] = useState<Scope3GHGContext | null>(null);

    // Initial Load
    useEffect(() => {
        const loadContext = async () => {
            // In a real app, projectId comes from a higher context or URL
            const mockProjectId = 'project-123';
            setLoading(true);
            try {
                // If moduleData has categories, use it (BaseModuleWrapper might have loaded it)
                // Otherwise fetch fresh
                const data = await scope3GHGService.getContext(mockProjectId);
                setContext(data);
                updateModuleData(data);
            } catch (error) {
                console.error("Failed to load GHG context", error);
            } finally {
                setLoading(false);
            }
        };

        if (!context) {
            loadContext();
        }
    }, []);

    const toggleRelevance = useCallback((categoryCode: string, isRelevant: boolean) => {
        if (!context) return;

        const updatedCategories = context.categories.map(cat =>
            cat.code === categoryCode
                ? { ...cat, relevance: isRelevant ? 'RELEVANT' : 'NOT_RELEVANT' as const }
                : cat
        );

        const newContext = { ...context, categories: updatedCategories };
        setContext(newContext);
        updateModuleData(newContext);

        // Async persist
        scope3GHGService.updateCategoryStatus('project-123', categoryCode, { relevance: isRelevant ? 'RELEVANT' : 'NOT_RELEVANT' });
    }, [context, updateModuleData]);

    const runSpendAnalysis = useCallback(async () => {
        if (!context) return;
        setLoading(true);
        try {
            const prioritizedCats = await scope3GHGService.runSpendBasedAnalysis('project-123', []);
            const newContext = { ...context, categories: prioritizedCats };
            setContext(newContext);
            updateModuleData(newContext);
        } finally {
            setLoading(false);
        }
    }, [context, updateModuleData]);

    return {
        context,
        loading,
        toggleRelevance,
        runSpendAnalysis
    };
};
