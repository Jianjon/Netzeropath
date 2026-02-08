import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ModuleType } from '../types/ProjectMemory';

export interface ModuleContextState {
    currentModuleId: ModuleType | null;
    moduleName: string;
    moduleData: any; // Data exposed to AI
    setModuleContext: (moduleId: ModuleType, name: string, data?: any) => void;
    updateModuleData: (data: any) => void;
}

const ModuleContext = createContext<ModuleContextState | undefined>(undefined);

export const ModuleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentModuleId, setCurrentModuleId] = useState<ModuleType | null>(null);
    const [moduleName, setModuleName] = useState<string>('');
    const [moduleData, setModuleData] = useState<any>({});

    const setModuleContext = (moduleId: ModuleType, name: string, data: any = {}) => {
        setCurrentModuleId(moduleId);
        setModuleName(name);
        setModuleData(data);
    };

    const updateModuleData = (data: any) => {
        setModuleData((prev: any) => ({ ...prev, ...data }));
    };

    return (
        <ModuleContext.Provider value={{
            currentModuleId,
            moduleName,
            moduleData,
            setModuleContext,
            updateModuleData
        }}>
            {children}
        </ModuleContext.Provider>
    );
};

export const useModuleContext = () => {
    const context = useContext(ModuleContext);
    if (!context) {
        throw new Error('useModuleContext must be used within a ModuleProvider');
    }
    return context;
};
