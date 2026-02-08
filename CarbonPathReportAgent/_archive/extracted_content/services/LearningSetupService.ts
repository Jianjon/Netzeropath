import { db } from './firebase';
import { doc, setDoc, getDoc, collection, addDoc, updateDoc } from 'firebase/firestore';
import { LearningSetup } from '../types/learningTypes';
import { ProjectMemoryService } from './ProjectMemoryService';
import { projectService } from './database/projectService';

export class LearningSetupService {
    private static COLLECTION_NAME = 'learning_setups';

    /**
     * Save or update the learning setup for a user/company
     */
    static async saveLearningSetup(userId: string, setup: LearningSetup): Promise<void> {
        try {
            // Using userId as document ID for 1:1 mapping, or auto-id if multiple setups allowed
            // Here assuming 1 setup per user for simplicity
            const docRef = doc(db, this.COLLECTION_NAME, userId);
            await setDoc(docRef, {
                ...setup,
                userId: userId, // Add userId for Firestore security rules
                updatedAt: new Date()
            }, { merge: true });
            console.log('Learning setup saved successfully');
        } catch (error) {
            console.error('Error saving learning setup:', error);
            throw error;
        }
    }

    /**
     * Get the existing learning setup for a user
     */
    static async getLearningSetup(userId: string): Promise<LearningSetup | null> {
        try {
            const docRef = doc(db, this.COLLECTION_NAME, userId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                return docSnap.data() as LearningSetup;
            } else {
                return null;
            }
        } catch (error) {
            console.error('Error getting learning setup:', error);
            throw error;
        }
    }

    /**
     * Fetch data from Project Nexus (ProjectMemory & CompanyProfile) to pre-fill the wizard
     */
    /**
     * Fetch data from Project Nexus (ProjectMemory & CompanyProfile) to pre-fill the wizard
     */
    static async getProjectNexusData(companyId?: string): Promise<Partial<LearningSetup>> {
        try {
            let targetCompanyId = companyId;

            // If no companyId provided, try to get the active project
            if (!targetCompanyId) {
                const activeProject = await projectService.getActiveProject();
                if (activeProject) {
                    targetCompanyId = activeProject.id;
                }
            }

            if (!targetCompanyId) {
                console.warn('No active project or company ID found');
                return {};
            }

            // 1. Get Project Memory
            const memory = ProjectMemoryService.getMemory(targetCompanyId);

            // 2. Get Project Details (for industry/name)
            const project = await projectService.getProject(targetCompanyId);

            // 3. Extract relevant info
            const partialSetup: Partial<LearningSetup> = {
                industry: project?.industry || '',
                companyContext: {
                    hasESGReport: !!memory.summaries.esg?.lastUpdated,
                    hasCarbonInventory: !!memory.summaries.carbon?.lastInventoryDate,
                    hasNetZeroTarget: false,
                    mainChallenges: []
                }
            };

            return partialSetup;
        } catch (error) {
            console.warn('Error fetching Project Nexus data:', error);
            return {};
        }
    }
}
