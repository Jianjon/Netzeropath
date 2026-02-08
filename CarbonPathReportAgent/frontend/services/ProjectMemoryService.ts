import { ProjectMemory, ActivityLogItem, ModuleType } from '../types/ProjectMemory';
import { DataStoreFactory } from './database/DataStoreFactory';

export class ProjectMemoryService {

    // Get memory for a specific company
    // Now async, and aggregates data from Firestore collections
    static async getMemory(companyId: string): Promise<ProjectMemory> {
        const store = DataStoreFactory.getStore();

        try {
            // 1. Get Company Document (for summaries)
            const companyDoc = await store.get<any>('companies', companyId);

            // 2. Get Activity Logs (Recent 50? Or all? For now, let's get all but sort them)
            // In a real app, we would paginate.
            const activities = await store.getSubCollection<ActivityLogItem>('companies', companyId, 'activity_logs');

            // Sort activities by timestamp desc
            activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

            return {
                companyId,
                activities: activities,
                summaries: companyDoc?.summaries || {},
                lastUpdated: companyDoc?.lastUpdated ? new Date(companyDoc.lastUpdated) : new Date()
            };
        } catch (e) {
            console.error("Failed to get project memory", e);
            return {
                companyId,
                activities: [],
                summaries: {},
                lastUpdated: new Date()
            };
        }
    }

    // Log a new activity
    static async logActivity(
        companyId: string,
        activity: Omit<ActivityLogItem, 'id' | 'timestamp'>
    ): Promise<void> {
        const store = DataStoreFactory.getStore();

        const newActivity: ActivityLogItem = {
            ...activity,
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            timestamp: new Date()
        };

        // Write to sub-collection
        await store.addToSubCollection(
            'companies',
            companyId,
            'activity_logs',
            newActivity.id,
            newActivity
        );

        // Update lastUpdated on company doc
        await store.update('companies', companyId, {
            lastUpdated: new Date()
        }).catch(async () => {
            // If update fails (doc might not exist), create it
            await store.create('companies', companyId, {
                companyId,
                summaries: {},
                lastUpdated: new Date()
            });
        });
    }

    // Update module summary
    static async updateSummary(
        companyId: string,
        module: keyof ProjectMemory['summaries'],
        data: any
    ): Promise<void> {
        const store = DataStoreFactory.getStore();

        // We need to use dot notation for nested updates in Firestore, 
        // but our IDataStore interface is generic.
        // For now, let's fetch, merge, and update. 
        // Optimization: IDataStore could support nested field updates if the underlying store supports it.

        const companyDoc = await store.get<any>('companies', companyId) || { summaries: {} };

        const currentSummary = companyDoc.summaries?.[module] || {};
        const updatedSummary = { ...currentSummary, ...data };

        const updates = {
            summaries: {
                ...companyDoc.summaries,
                [module]: updatedSummary
            },
            lastUpdated: new Date()
        };

        if (await store.get('companies', companyId)) {
            await store.update('companies', companyId, updates);
        } else {
            await store.create('companies', companyId, {
                companyId,
                ...updates
            });
        }
    }

    // Get activities with optional filtering
    static async getActivities(
        companyId: string,
        filter?: { module?: ModuleType, importance?: 'high' | 'medium' | 'low' }
    ): Promise<ActivityLogItem[]> {
        // In Firestore, we should use query() here.
        // But our IDataStore.query is simple. 
        // Let's fetch all (cached/optimized by Firestore SDK) and filter in memory for now, 
        // or use getMemory which already fetches them.

        const memory = await this.getMemory(companyId);
        let activities = memory.activities;

        if (filter?.module) {
            activities = activities.filter(a => a.moduleId === filter.module);
        }
        if (filter?.importance) {
            activities = activities.filter(a => a.importance === filter.importance);
        }

        return activities;
    }

    // Get Carbon Data (Pending Implementation)
    static async getCarbonData(companyId: string): Promise<any> {
        // TODO: Integrate with Carbon Management module when ready
        // For now, return null or mock data structure
        const memory = await this.getMemory(companyId);
        return memory.summaries?.['Carbon'] || null;
    }

    // Get TCFD Data
    static async getTCFDData(companyId: string): Promise<any> {
        const memory = await this.getMemory(companyId);
        return memory.summaries?.['TCFD'] || null;
    }

    // Save IFRS S2 Data
    static async saveIFRSS2Data(companyId: string, data: any): Promise<void> {
        // 'IFRS_S2' is not a key in summaries, it seems we should use a generic approach or add it to types.
        // For now, let's cast to any to bypass strict type checking on the dynamic key, 
        // or better, update the ProjectMemory interface. 
        // But to be safe and quick:
        await this.updateSummary(companyId, 'tcfd' as any, { ifrs_s2: data });
    }

    // Get IFRS S2 Data
    static async getIFRSS2Data(companyId: string): Promise<any> {
        const memory = await this.getMemory(companyId);
        return (memory.summaries?.tcfd as any)?.ifrs_s2 || null;
    }

    // Save Scope 3 Data
    static async saveScope3Data(companyId: string, data: any): Promise<void> {
        // We store Scope 3 data under the 'carbon' summary
        const currentCarbonData = await this.getCarbonData(companyId) || {};
        const updatedCarbonData = {
            ...currentCarbonData,
            scope3: {
                ...currentCarbonData.scope3,
                ...data
            }
        };
        await this.updateSummary(companyId, 'carbon', updatedCarbonData);
    }

    // Get Scope 3 Data
    static async getScope3Data(companyId: string): Promise<any> {
        const carbonData = await this.getCarbonData(companyId);
        return carbonData?.scope3 || null;
    }

    // Clear memory (for testing/reset)
    static async clearMemory(companyId: string): Promise<void> {
        // This is harder with sub-collections. 
        // We would need to delete the company doc and all sub-collection docs.
        // For now, just delete the company doc.
        const store = DataStoreFactory.getStore();
        await store.delete('companies', companyId);
    }
}
