import { ProjectMemory, ActivityLogItem, ModuleType } from '../types/ProjectMemory';

const STORAGE_KEY_PREFIX = 'carbonpath_project_memory_';

export class ProjectMemoryService {

    private static getStorageKey(companyId: string): string {
        return `${STORAGE_KEY_PREFIX}${companyId}`;
    }

    // Get memory for a specific company
    static getMemory(companyId: string): ProjectMemory {
        const key = this.getStorageKey(companyId);
        const stored = localStorage.getItem(key);

        if (!stored) {
            return {
                companyId,
                activities: [],
                summaries: {},
                lastUpdated: new Date()
            };
        }

        try {
            const parsed = JSON.parse(stored);
            // Rehydrate dates
            parsed.activities = parsed.activities.map((a: any) => ({
                ...a,
                timestamp: new Date(a.timestamp)
            }));
            parsed.lastUpdated = new Date(parsed.lastUpdated);
            // Rehydrate summary dates if they exist
            if (parsed.summaries.carbon?.lastInventoryDate) {
                parsed.summaries.carbon.lastInventoryDate = new Date(parsed.summaries.carbon.lastInventoryDate);
            }
            if (parsed.summaries.esg?.lastUpdated) {
                parsed.summaries.esg.lastUpdated = new Date(parsed.summaries.esg.lastUpdated);
            }
            return parsed;
        } catch (e) {
            console.error("Failed to parse project memory", e);
            return {
                companyId,
                activities: [],
                summaries: {},
                lastUpdated: new Date()
            };
        }
    }

    // Save memory
    private static saveMemory(memory: ProjectMemory): void {
        const key = this.getStorageKey(memory.companyId);
        localStorage.setItem(key, JSON.stringify(memory));
    }

    // Log a new activity
    static logActivity(
        companyId: string,
        activity: Omit<ActivityLogItem, 'id' | 'timestamp'>
    ): void {
        const memory = this.getMemory(companyId);

        const newActivity: ActivityLogItem = {
            ...activity,
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            timestamp: new Date()
        };

        // Add to beginning of list (newest first)
        memory.activities.unshift(newActivity);
        memory.lastUpdated = new Date();

        this.saveMemory(memory);
    }

    // Update module summary
    static updateSummary(
        companyId: string,
        module: keyof ProjectMemory['summaries'],
        data: any
    ): void {
        const memory = this.getMemory(companyId);

        memory.summaries[module] = {
            ...memory.summaries[module],
            ...data
        };
        memory.lastUpdated = new Date();

        this.saveMemory(memory);
    }

    // Get activities with optional filtering
    static getActivities(
        companyId: string,
        filter?: { module?: ModuleType, importance?: 'high' | 'medium' | 'low' }
    ): ActivityLogItem[] {
        const memory = this.getMemory(companyId);
        let activities = memory.activities;

        if (filter?.module) {
            activities = activities.filter(a => a.moduleId === filter.module);
        }
        if (filter?.importance) {
            activities = activities.filter(a => a.importance === filter.importance);
        }

        return activities;
    }

    // Clear memory (for testing/reset)
    static clearMemory(companyId: string): void {
        const key = this.getStorageKey(companyId);
        localStorage.removeItem(key);
    }
}
