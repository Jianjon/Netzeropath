/**
 * Local Storage Service using Dexie (IndexedDB wrapper)
 * 
 * Provides local-first data persistence for the platform.
 * All sensitive company data is stored locally, never sent to cloud.
 */

import Dexie, { Table } from 'dexie';
import type {
    Project,
    CompanyProfile,
    AgentMessage,
    ModuleProgress,
    UserPreferences,
    OfflineAction,
    ModuleId,
} from '@/types';

export interface ChatHistory {
    id?: number;
    projectId: string;
    moduleId: ModuleId;
    messages: AgentMessage[];
    createdAt: Date;
    updatedAt: Date;
}

export interface SavedReport {
    id?: number;
    projectId: string;
    moduleId: ModuleId;
    reportType: string;
    content: string;
    format: 'html' | 'markdown' | 'json';
    createdAt: Date;
}

class LocalDatabase extends Dexie {
    projects!: Table<Project>;
    companyProfiles!: Table<CompanyProfile>;
    moduleProgress!: Table<ModuleProgress & { id?: number; projectId: string }>;
    chatHistories!: Table<ChatHistory>;
    savedReports!: Table<SavedReport>;
    userPreferences!: Table<UserPreferences & { id?: number }>;
    offlineQueue!: Table<OfflineAction>;

    constructor() {
        super('IFRSPlatformDB');

        this.version(1).stores({
            projects: 'id, name, createdAt, updatedAt',
            companyProfiles: 'id, [basicInfo.name], createdAt',
            moduleProgress: '++id, projectId, moduleId, [projectId+moduleId]',
            chatHistories: '++id, projectId, moduleId, [projectId+moduleId]',
            savedReports: '++id, projectId, moduleId, reportType, createdAt',
            userPreferences: '++id',
            offlineQueue: 'id, synced, timestamp',
        });
    }
}

const db = new LocalDatabase();

export class LocalStorageService {
    // ============================================================================
    // Project Operations
    // ============================================================================

    async createProject(project: Project): Promise<string> {
        await db.projects.add(project);
        return project.id;
    }

    async getProject(id: string): Promise<Project | undefined> {
        return db.projects.get(id);
    }

    async getAllProjects(): Promise<Project[]> {
        return db.projects.orderBy('updatedAt').reverse().toArray();
    }

    async updateProject(id: string, updates: Partial<Project>): Promise<void> {
        await db.projects.update(id, { ...updates, updatedAt: new Date() });
    }

    async deleteProject(id: string): Promise<void> {
        await db.transaction('rw',
            [db.projects, db.companyProfiles, db.moduleProgress, db.chatHistories, db.savedReports],
            async () => {
                await db.projects.delete(id);
                // Also delete related data
                await db.moduleProgress.where('projectId').equals(id).delete();
                await db.chatHistories.where('projectId').equals(id).delete();
                await db.savedReports.where('projectId').equals(id).delete();
            }
        );
    }

    // ============================================================================
    // Company Profile Operations
    // ============================================================================

    async saveCompanyProfile(profile: CompanyProfile): Promise<string> {
        await db.companyProfiles.put(profile);
        return profile.id;
    }

    async getCompanyProfile(id: string): Promise<CompanyProfile | undefined> {
        return db.companyProfiles.get(id);
    }

    // ============================================================================
    // Module Progress Operations
    // ============================================================================

    async saveModuleProgress(
        projectId: string,
        progress: ModuleProgress
    ): Promise<void> {
        const existing = await db.moduleProgress
            .where('[projectId+moduleId]')
            .equals([projectId, progress.moduleId])
            .first();

        if (existing) {
            await db.moduleProgress.update(existing.id!, {
                ...progress,
                projectId,
                lastUpdated: new Date(),
            });
        } else {
            await db.moduleProgress.add({
                ...progress,
                projectId,
                lastUpdated: new Date(),
            });
        }
    }

    async getModuleProgress(
        projectId: string,
        moduleId: ModuleId
    ): Promise<ModuleProgress | undefined> {
        const result = await db.moduleProgress
            .where('[projectId+moduleId]')
            .equals([projectId, moduleId])
            .first();

        if (result) {
            const { id, projectId: _, ...progress } = result;
            return progress as ModuleProgress;
        }
        return undefined;
    }

    async getAllModuleProgress(projectId: string): Promise<ModuleProgress[]> {
        const results = await db.moduleProgress
            .where('projectId')
            .equals(projectId)
            .toArray();

        return results.map(({ id, projectId: _, ...progress }) =>
            progress as ModuleProgress
        );
    }

    // ============================================================================
    // Chat History Operations
    // ============================================================================

    async saveChatHistory(
        projectId: string,
        moduleId: ModuleId,
        messages: AgentMessage[]
    ): Promise<void> {
        const existing = await db.chatHistories
            .where('[projectId+moduleId]')
            .equals([projectId, moduleId])
            .first();

        if (existing) {
            await db.chatHistories.update(existing.id!, {
                messages,
                updatedAt: new Date(),
            });
        } else {
            await db.chatHistories.add({
                projectId,
                moduleId,
                messages,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        }
    }

    async getChatHistory(
        projectId: string,
        moduleId: ModuleId
    ): Promise<AgentMessage[]> {
        const result = await db.chatHistories
            .where('[projectId+moduleId]')
            .equals([projectId, moduleId])
            .first();

        return result?.messages ?? [];
    }

    // ============================================================================
    // Report Operations
    // ============================================================================

    async saveReport(report: Omit<SavedReport, 'id'>): Promise<number> {
        return db.savedReports.add(report as SavedReport);
    }

    async getReports(projectId: string, moduleId?: ModuleId): Promise<SavedReport[]> {
        let query = db.savedReports.where('projectId').equals(projectId);

        const results = await query.toArray();

        if (moduleId) {
            return results.filter(r => r.moduleId === moduleId);
        }
        return results;
    }

    // ============================================================================
    // User Preferences Operations
    // ============================================================================

    async getUserPreferences(): Promise<UserPreferences> {
        const prefs = await db.userPreferences.toCollection().first();
        return prefs ?? {
            language: 'zh-TW',
            theme: 'system',
            autoSave: true,
            showTutorial: true,
        };
    }

    async saveUserPreferences(prefs: UserPreferences): Promise<void> {
        const existing = await db.userPreferences.toCollection().first();
        if (existing) {
            await db.userPreferences.update(existing.id!, prefs);
        } else {
            await db.userPreferences.add(prefs);
        }
    }

    // ============================================================================
    // Offline Queue Operations
    // ============================================================================

    async addToOfflineQueue(action: OfflineAction): Promise<void> {
        await db.offlineQueue.add(action);
    }

    async getOfflineQueue(): Promise<OfflineAction[]> {
        return db.offlineQueue.where('synced').equals(0).toArray();
    }

    async markSynced(actionId: string): Promise<void> {
        await db.offlineQueue.update(actionId, { synced: true });
    }

    async clearSyncedActions(): Promise<void> {
        await db.offlineQueue.where('synced').equals(1).delete();
    }

    // ============================================================================
    // Utility Operations
    // ============================================================================

    async clearAllData(): Promise<void> {
        await db.delete();
        await db.open();
    }

    async exportData(): Promise<Record<string, unknown>> {
        const [
            projects,
            companyProfiles,
            moduleProgress,
            chatHistories,
            savedReports,
            userPreferences,
        ] = await Promise.all([
            db.projects.toArray(),
            db.companyProfiles.toArray(),
            db.moduleProgress.toArray(),
            db.chatHistories.toArray(),
            db.savedReports.toArray(),
            db.userPreferences.toArray(),
        ]);

        return {
            exportedAt: new Date().toISOString(),
            version: '1.0',
            data: {
                projects,
                companyProfiles,
                moduleProgress,
                chatHistories,
                savedReports,
                userPreferences,
            },
        };
    }
}

export const localStorageService = new LocalStorageService();
export default localStorageService;
