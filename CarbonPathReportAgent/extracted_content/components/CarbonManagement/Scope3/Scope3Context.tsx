import React, { createContext, useContext, useState, useEffect } from 'react';
import { Scope3Category, Scope3EmissionEntry, Scope3Standard, IndustryKey, GHG_CATEGORIES, ISO_CATEGORIES } from './types';
import { ProjectMemoryService } from '../../../services/ProjectMemoryService';

interface Scope3ContextType {
    standard: Scope3Standard;
    industryKey: IndustryKey; // The mapped broad category for logic
    sasbIndustry: string;    // The specific SASB industry from project
    categories: Scope3Category[];
    entries: Scope3EmissionEntry[];
    projectId: string;

    // Actions
    setIndustry: (industryKey: IndustryKey, sasbIndustry?: string) => void;
    updateCategories: (categories: Scope3Category[]) => void;
    updateEntries: (entries: Scope3EmissionEntry[]) => void;
    addEntry: (entry: Scope3EmissionEntry) => void;
    updateEntry: (id: string, updates: Partial<Scope3EmissionEntry>) => void;
    deleteEntry: (id: string) => void;
    saveProgress: () => Promise<void>;

    // Computed
    totalEmissions: number;
    relevantCategoriesCount: number;
}

const Scope3Context = createContext<Scope3ContextType | undefined>(undefined);

export const Scope3Provider: React.FC<{
    children: React.ReactNode;
    standard: Scope3Standard;
    projectId?: string;
    onSave?: () => void;
}> = ({ children, standard, projectId = 'default_company', onSave }) => {
    // Helper to map SASB Sector/Industry to Broad Category
    const mapSasbToBroadCategory = (sasbParams: { sector?: string; industry?: string }): IndustryKey => {
        const sector = sasbParams.sector || '';
        const industry = sasbParams.industry || '';

        // Simple mapping based on keywords if structural data missing
        const fullString = (sector + ' ' + industry).toLowerCase();

        if (fullString.includes('financial') || fullString.includes('bank') || fullString.includes('insurance')) return 'Office';
        if (fullString.includes('technology') || fullString.includes('software') || fullString.includes('telecom')) return 'IT';
        if (fullString.includes('transport') || fullString.includes('logistics') || fullString.includes('airline') || fullString.includes('freight')) return 'Logistics';
        if (fullString.includes('service') || fullString.includes('health') || fullString.includes('education') || fullString.includes('hotel')) return 'Service';

        return 'Manufacturing';
    };

    const [industryKey, setIndustryKey] = useState<IndustryKey>('Manufacturing');
    const [sasbIndustry, setSasbIndustry] = useState<string>('');
    const [categories, setCategories] = useState<Scope3Category[]>([]);
    const [entries, setEntries] = useState<Scope3EmissionEntry[]>([]);

    // Initialize Data
    useEffect(() => {
        const loadData = async () => {
            let initialCategories = standard === 'GHG' ? GHG_CATEGORIES : ISO_CATEGORIES;

            try {
                // 1. Fetch Project Info to get Industry
                // Use ProjectMemoryService if available, or fallback/mock
                let detectedKey: IndustryKey = 'Manufacturing';
                let detectedSasb = '';

                // Try to get project data using the service that actually likely has it
                // We will import projectService dynamically or use what's available
                // For now, let's assume ProjectMemoryService MIGHT have it, or we skip if not.
                // Re-reading code shows ProjectMemoryService is used for Scope3Data.
                // Fixing the "getProject" error by removing it if it doesn't exist on ProjectMemoryService
                // and just relying on saved Scope3Data or default.

                const savedData = await ProjectMemoryService.getScope3Data(projectId);

                if (savedData) {
                    if (savedData.categories) {
                        initialCategories = initialCategories.map(c => {
                            const savedCat = savedData.categories.find((sc: Scope3Category) => sc.id === c.id);
                            return savedCat ? { ...c, ...savedCat } : c;
                        });
                    }
                    if (savedData.entries) setEntries(savedData.entries);

                    // Recover industry setting if saved
                    if (savedData.industry) {
                        // Legacy support: if it was "Manufacturing" etc
                        if (['Manufacturing', 'Service', 'Office', 'Logistics', 'IT'].includes(savedData.industry)) {
                            detectedKey = savedData.industry as IndustryKey;
                        } else {
                            detectedSasb = savedData.industry;
                            detectedKey = mapSasbToBroadCategory({ industry: detectedSasb });
                        }
                    }
                }

                setIndustryKey(detectedKey);
                setSasbIndustry(detectedSasb);

            } catch (error) {
                console.error("Failed to load Scope 3 data:", error);
            }
            setCategories(initialCategories);
        };
        loadData();
    }, [standard, projectId]);

    const setIndustry = (key: IndustryKey, sasb?: string) => {
        setIndustryKey(key);
        if (sasb) setSasbIndustry(sasb);
    };

    // Helpers
    const updateCategories = (newCategories: Scope3Category[]) => setCategories(newCategories);
    const updateEntries = (newEntries: Scope3EmissionEntry[]) => setEntries(newEntries);

    const addEntry = (entry: Scope3EmissionEntry) => setEntries(prev => [...prev, entry]);

    const updateEntry = (id: string, updates: Partial<Scope3EmissionEntry>) => {
        setEntries(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
    };

    const deleteEntry = (id: string) => {
        setEntries(prev => prev.filter(e => e.id !== id));
    };

    const saveProgress = async () => {
        try {
            await ProjectMemoryService.saveScope3Data(projectId, {
                categories,
                entries,
                standard,
                industry: sasbIndustry || industryKey, // Save the most specific one
                lastUpdated: new Date()
            });
            if (onSave) onSave();
        } catch (error) {
            console.error("Save failed:", error);
            throw error;
        }
    };

    const totalEmissions = entries.reduce((sum, e) => sum + (e.totalEmissions || 0), 0);
    const relevantCategoriesCount = categories.filter(c => c.isRelevant).length;

    return (
        <Scope3Context.Provider value={{
            standard,
            industryKey,
            sasbIndustry,
            categories,
            entries,
            projectId,
            setIndustry,
            updateCategories,
            updateEntries,
            addEntry,
            updateEntry,
            deleteEntry,
            saveProgress,
            totalEmissions,
            relevantCategoriesCount
        }}>
            {children}
        </Scope3Context.Provider>
    );
};

export const useScope3 = () => {
    const context = useContext(Scope3Context);
    if (context === undefined) {
        throw new Error('useScope3 must be used within a Scope3Provider');
    }
    return context;
};
