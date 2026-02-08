import { db } from './firebase';
import { doc, setDoc, getDoc, collection, addDoc, updateDoc } from 'firebase/firestore';
import { LearningSetup } from '../types/learningTypes';
import { ProjectMemoryService } from './ProjectMemoryService';
import { projectService } from './database/projectService';
import { EnhancedCompanyProfileService } from './EnhancedCompanyProfileService';

export class LearningSetupService {
    private static COLLECTION_NAME = 'learning_setups';

    /**
     * Save or update the learning setup for a user/company
     */
    static async saveLearningSetup(userId: string, setup: LearningSetup): Promise<void> {
        try {
            // Bypass for Test User (Simulation)
            if (userId === 'Test User' || userId === 'User') {
                console.warn('Bypassing Firestore save for Test User');
                return;
            }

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
    static async getProjectNexusData(companyId?: string): Promise<Partial<LearningSetup>> {
        try {
            let targetCompanyId = companyId;

            // If no companyId provided, try to get the active project
            if (!targetCompanyId) {
                console.log('[LearningSetupService] No companyId provided, fetching active project...');
                try {
                    // Try Firestore first
                    const activeProject = await projectService.getActiveProject();
                    if (activeProject) {
                        console.log('[LearningSetupService] Active project found (Firestore):', activeProject.id, activeProject.name);
                        targetCompanyId = activeProject.id;
                    } else {
                        console.warn('[LearningSetupService] No active project in Firestore. Trying LocalStorage fallback...');

                        // Fallback to LocalStorage
                        const localProject = localStorage.getItem('activeProject');
                        if (localProject) {
                            const project = JSON.parse(localProject);
                            console.log('[LearningSetupService] Active project found (LocalStorage):', project.id, project.name);
                            targetCompanyId = project.id;
                        } else {
                            console.warn('[LearningSetupService] No active project in LocalStorage either.');
                        }
                    }
                } catch (err: any) {
                    console.error('[LearningSetupService] Error fetching active project from Firestore:', err);

                    // If Firestore fails (permissions), try LocalStorage
                    if (err.code === 'permission-denied' || err.message?.includes('permission')) {
                        console.log('[LearningSetupService] Firestore permission denied, using LocalStorage fallback...');
                        const localProject = localStorage.getItem('activeProject');
                        if (localProject) {
                            const project = JSON.parse(localProject);
                            console.log('[LearningSetupService] Active project found (LocalStorage):', project.id);
                            targetCompanyId = project.id;
                        }
                    }
                }
            }

            if (!targetCompanyId) {
                console.warn('[LearningSetupService] No companyId available, returning empty data');
                return {};
            }

            console.log('[LearningSetupService] Fetching data for company:', targetCompanyId);

            // Get profile from EnhancedCompanyProfileService (already uses LocalStorage)
            let profile = EnhancedCompanyProfileService.getProfileById(targetCompanyId);

            // Fallback: If profile not found by ID, try searching by name
            if (!profile) {
                console.log('[LearningSetupService] Profile not found by ID, trying search...');
                const allProfiles = EnhancedCompanyProfileService.searchProfiles('');
                if (allProfiles.length > 0) {
                    profile = allProfiles[0];
                    console.log('[LearningSetupService] Using first available profile:', profile.companyName);
                }
            }

            if (!profile) {
                console.warn('[LearningSetupService] No profile found');
                return {};
            }

            console.log('[LearningSetupService] Profile found:', profile.companyName);

            // Try to get project memory (may fail with Firestore permissions, that's OK)
            let memory = null;
            try {
                memory = await ProjectMemoryService.getMemory(targetCompanyId); // Changed from getProjectMemory to getMemory
                console.log('[LearningSetupService] Memory retrieved from Firestore');
            } catch (memErr) {
                console.log('[LearningSetupService] Could not retrieve memory from Firestore (expected if no permissions)');
                // Try LocalStorage fallback
                const localMemory = localStorage.getItem(`projectMemory_${targetCompanyId}`);
                if (localMemory) {
                    memory = JSON.parse(localMemory);
                    console.log('[LearningSetupService] Memory retrieved from LocalStorage');
                }
            }

            // Map employee range to company size
            let companySize: 'small' | 'medium' | 'large' = 'medium';
            if (profile?.employeeRange) {
                if (profile.employeeRange === '1-50') companySize = 'small';
                else if (['51-200', '201-500'].includes(profile.employeeRange)) companySize = 'medium';
                else companySize = 'large';
            }

            // 4. Extract relevant info
            return {
                industry: profile?.sasbIndustry || '',
                companySize: companySize,
                companyContext: {
                    companyName: profile.companyName,
                    industry: profile.sasbIndustry || '未指定',
                    hasSustainabilityReport: profile.esgStatus?.hasSustainabilityReport || false,
                    currentChallenges: profile.esgStatus?.mainChallenges || []
                },
                richProfile: profile
            };
        } catch (error) {
            console.error('[LearningSetupService] Error in getProjectNexusData:', error);
            return {};
        }
    }
}
