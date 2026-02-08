import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// ===== Unknown Item (Gap) Tracking =====
export interface UnknownItem {
    id: string;
    field: string;
    stepId: number;
    stepName: string;
    timestamp: Date;
    reason?: string;
}

// ===== Module Context State =====
export interface ModuleState {
    currentStep: number;
    totalSteps: number;
    isSaving: boolean;
    lastSaved: Date | null;
    unknownItems: UnknownItem[];
    isComplete: boolean;
}

// ===== Module Context Interface =====
interface ModuleContextValue {
    state: ModuleState;
    setCurrentStep: (step: number) => void;
    nextStep: () => void;
    prevStep: () => void;
    markAsSaving: (isSaving: boolean) => void;
    updateLastSaved: () => void;
    addUnknownItem: (item: Omit<UnknownItem, 'id' | 'timestamp'>) => void;
    removeUnknownItem: (id: string) => void;
    clearUnknownItems: () => void;
    markAsComplete: () => void;
}

const defaultState: ModuleState = {
    currentStep: 0,
    totalSteps: 8,
    isSaving: false,
    lastSaved: null,
    unknownItems: [],
    isComplete: false,
};

const ModuleContext = createContext<ModuleContextValue | undefined>(undefined);

// ===== Provider Props =====
interface ModuleProviderProps {
    children: ReactNode;
    totalSteps?: number;
    initialStep?: number;
}

// ===== Module Provider =====
export const ModuleProvider: React.FC<ModuleProviderProps> = ({
    children,
    totalSteps = 8,
    initialStep = 0,
}) => {
    const [state, setState] = useState<ModuleState>({
        ...defaultState,
        totalSteps,
        currentStep: initialStep,
    });

    const setCurrentStep = useCallback((step: number) => {
        setState((prev) => ({
            ...prev,
            currentStep: Math.max(0, Math.min(step, prev.totalSteps - 1)),
        }));
    }, []);

    const nextStep = useCallback(() => {
        setState((prev) => ({
            ...prev,
            currentStep: Math.min(prev.currentStep + 1, prev.totalSteps - 1),
        }));
    }, []);

    const prevStep = useCallback(() => {
        setState((prev) => ({
            ...prev,
            currentStep: Math.max(prev.currentStep - 1, 0),
        }));
    }, []);

    const markAsSaving = useCallback((isSaving: boolean) => {
        setState((prev) => ({ ...prev, isSaving }));
    }, []);

    const updateLastSaved = useCallback(() => {
        setState((prev) => ({ ...prev, lastSaved: new Date(), isSaving: false }));
    }, []);

    const addUnknownItem = useCallback((item: Omit<UnknownItem, 'id' | 'timestamp'>) => {
        const newItem: UnknownItem = {
            ...item,
            id: `unknown-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date(),
        };
        setState((prev) => ({
            ...prev,
            unknownItems: [...prev.unknownItems, newItem],
        }));
    }, []);

    const removeUnknownItem = useCallback((id: string) => {
        setState((prev) => ({
            ...prev,
            unknownItems: prev.unknownItems.filter((item) => item.id !== id),
        }));
    }, []);

    const clearUnknownItems = useCallback(() => {
        setState((prev) => ({ ...prev, unknownItems: [] }));
    }, []);

    const markAsComplete = useCallback(() => {
        setState((prev) => ({ ...prev, isComplete: true }));
    }, []);

    return (
        <ModuleContext.Provider
            value={{
                state,
                setCurrentStep,
                nextStep,
                prevStep,
                markAsSaving,
                updateLastSaved,
                addUnknownItem,
                removeUnknownItem,
                clearUnknownItems,
                markAsComplete,
            }}
        >
            {children}
        </ModuleContext.Provider>
    );
};

// ===== Hook =====
export const useModule = (): ModuleContextValue => {
    const context = useContext(ModuleContext);
    if (!context) {
        throw new Error('useModule must be used within a ModuleProvider');
    }
    return context;
};

export default ModuleContext;
