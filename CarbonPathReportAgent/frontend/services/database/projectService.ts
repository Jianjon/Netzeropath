import {
    collection,
    doc,
    addDoc,
    getDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    serverTimestamp,
    serverTimestamp,
    setDoc,
    limit
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { db } from '../firebase';


export interface Project {
    id?: string;
    userId?: string;
    name: string;
    industry?: string;
    description?: string;
    metadata?: any;
    createdAt?: any;
    updatedAt?: any;
    isActive?: boolean;
}

export interface IFRSData {
    id?: string;
    projectId: string;
    currentStep: number;
    selectedRisks: string[];
    assetFinancialData: Record<string, any>;
    financialImpacts: Record<string, any>;
    strategyCosts: Record<string, any>;
    netImpacts: any[];
    valueChainAnalysis?: any;
    reportData?: any;
    updatedAt?: any;
}

export class ProjectService {
    private getCurrentUserId(): string {
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) {
            // Allow dev mode without auth for now, or throw error
            console.warn('User not authenticated, using anonymous/dev ID');
            return 'dev-user';
        }
        return user.uid;
    }

    /**
     * Create a new project
     */
    async createProject(project: Omit<Project, 'userId' | 'createdAt' | 'updatedAt'>): Promise<Project> {
        const userId = this.getCurrentUserId();
        const projectData = {
            ...project,
            userId,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };

        const docRef = await addDoc(collection(db, 'projects'), projectData);
        return { id: docRef.id, ...projectData };
    }

    /**
     * Get all projects for current user
     */
    async getProjects(): Promise<Project[]> {
        const userId = this.getCurrentUserId();
        const q = query(
            collection(db, 'projects'),
            where('userId', '==', userId),
            orderBy('createdAt', 'desc')
        );

        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Project));
    }

    /**
     * Get a specific project by ID
     */
    async getProject(id: string): Promise<Project | null> {
        const docRef = doc(db, 'projects', id);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) return null;
        return { id: docSnap.id, ...docSnap.data() } as Project;
    }

    /**
     * Update a project
     */
    async updateProject(id: string, updates: Partial<Project>): Promise<void> {
        const docRef = doc(db, 'projects', id);
        await updateDoc(docRef, {
            ...updates,
            updatedAt: serverTimestamp()
        });
    }

    /**
     * Delete a project
     */
    async deleteProject(id: string): Promise<void> {
        await deleteDoc(doc(db, 'projects', id));
        // TODO: Delete associated TCFD and IFRS data if needed (or rely on client to handle)
    }

    /**
     * Save TCFD data for a project
     */
    async saveTCFDData(projectId: string, tcfdData: any): Promise<void> {
        // We use a subcollection or a separate collection keyed by projectId
        // Using a separate collection 'tcfd_data' with document ID = projectId for 1:1 mapping
        const docRef = doc(db, 'tcfd_data', projectId);
        await setDoc(docRef, {
            projectId,
            data: tcfdData,
            updatedAt: serverTimestamp()
        }, { merge: true });
    }

    /**
     * Get TCFD data for a project
     */
    async getTCFDData(projectId: string): Promise<any | null> {
        const docRef = doc(db, 'tcfd_data', projectId);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) return null;
        return docSnap.data();
    }

    /**
     * Save IFRS S2 data for a project
     */
    async saveIFRSData(projectId: string, ifrsData: Omit<IFRSData, 'projectId'>): Promise<void> {
        const docRef = doc(db, 'ifrs_data', projectId);
        await setDoc(docRef, {
            projectId,
            ...ifrsData,
            updatedAt: serverTimestamp()
        }, { merge: true });
    }

    /**
     * Get IFRS S2 data for a project
     */
    async getIFRSData(projectId: string): Promise<IFRSData | null> {
        const docRef = doc(db, 'ifrs_data', projectId);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) return null;
        return { id: docSnap.id, ...docSnap.data() } as IFRSData;
    }
    /**
     * Set a project as active and deactivate others
     */
    async setActiveProject(projectId: string): Promise<void> {
        const userId = this.getCurrentUserId();
        const projects = await this.getProjects();

        // Batch update to ensure atomicity
        // Note: Firestore batch limit is 500 operations
        // For now, we'll just update sequentially or use a simple loop as we don't expect many projects

        // 1. Deactivate all other projects
        const updatePromises = projects.map(p => {
            if (p.id !== projectId && p.isActive) {
                return this.updateProject(p.id!, { isActive: false });
            }
            return Promise.resolve();
        });

        await Promise.all(updatePromises);

        // 2. Activate target project
        await this.updateProject(projectId, { isActive: true });
    }

    /**
     * Get the currently active project
     */
    async getActiveProject(): Promise<Project | null> {
        const userId = this.getCurrentUserId();
        const q = query(
            collection(db, 'projects'),
            where('userId', '==', userId),
            where('isActive', '==', true),
            orderBy('updatedAt', 'desc'), // In case of race condition, take latest
            limit(1)
        );

        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) return null;

        const doc = querySnapshot.docs[0];
        return { id: doc.id, ...doc.data() } as Project;
    }
}

export const projectService = new ProjectService();
