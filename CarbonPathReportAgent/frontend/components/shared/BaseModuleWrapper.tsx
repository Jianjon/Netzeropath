import React, { useEffect } from 'react';
import { useModuleContext } from '../../context/ModuleContext';
import { ProjectMemoryService } from '../../services/ProjectMemoryService';
import { ModuleType } from '../../types/ProjectMemory';
import { projectService } from '../../services/database/projectService';

interface BaseModuleWrapperProps {
    moduleId: ModuleType;
    moduleName: string;
    children: React.ReactNode;
    initialData?: any;
    // Optional: Callback to fetch fresh data for AI
    dataProvider?: () => Promise<any>;
}

export const BaseModuleWrapper: React.FC<BaseModuleWrapperProps> = ({
    moduleId,
    moduleName,
    children,
    initialData = {},
    dataProvider
}) => {
    const { setModuleContext, updateModuleData } = useModuleContext();

    useEffect(() => {
        const initModule = async () => {
            // 1. Update Global Context for AI
            setModuleContext(moduleId, moduleName, initialData);

            // 2. Log Activity (Auto-Log)
            const activeProject = await projectService.getActiveProject();
            if (activeProject) {
                await ProjectMemoryService.logActivity(activeProject.id, {
                    moduleId,
                    title: `進入 ${moduleName}`,
                    description: `用戶開始檢視/編輯 ${moduleName} 模組`,
                    tags: ['navigation', 'auto-log'],
                    importance: 'low'
                });
            }

            // 3. If dataProvider exists, fetch fresh data
            if (dataProvider) {
                try {
                    const freshData = await dataProvider();
                    updateModuleData(freshData);
                } catch (e) {
                    console.error('Failed to fetch module data via provider', e);
                }
            }
        };

        initModule();
    }, [moduleId, moduleName]); // Run when module changes

    return (
        <div className="base-module-wrapper h-full flex flex-col">
            {/* 
                Future: We could inject a standard header here 
                or a "Module Action Bar" for the Unified Action Center 
            */}
            {children}
        </div>
    );
};
