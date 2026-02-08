import {
    getFirestore,
    collection,
    doc,
    addDoc,
    getDoc,
    getDocs,
    setDoc,
    query,
    where,
    orderBy,
    Timestamp,
    serverTimestamp
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { LearningSetup, LearningCurriculum, LearningProgress, CompanyFeedback } from '../../types/learningTypes';

// Initialize Firestore
const db = getFirestore();

export class LearningService {
    /**
     * Get current user ID from Firebase Auth
     */
    private getCurrentUserId(): string {
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) {
            throw new Error('User not authenticated');
        }
        return user.uid;
    }

    /**
     * Save learning setup to Firestore
     */
    async saveLearningSetup(setup: LearningSetup, companyId?: string): Promise<string> {
        const userId = this.getCurrentUserId();

        const setupData = {
            userId,
            companyId: companyId || null,
            industry: setup.industry,
            companySize: setup.companySize,
            role: setup.role,
            knowledgeLevel: setup.knowledgeLevel,
            learningPreferences: setup.learningPreferences,
            companyContext: setup.companyContext,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };

        const docRef = await addDoc(collection(db, 'learning_setups'), setupData);
        return docRef.id;
    }

    /**
     * Save generated curriculum to Firestore
     */
    async saveCurriculum(setupId: string, curriculum: LearningCurriculum): Promise<string> {
        const userId = this.getCurrentUserId();

        const curriculumData = {
            setupId,
            userId,
            title: curriculum.title,
            description: curriculum.description,
            totalUnits: curriculum.totalUnits,
            estimatedHours: curriculum.estimatedHours,
            curriculum: {
                modules: curriculum.modules
            },
            createdAt: serverTimestamp()
        };

        const docRef = await addDoc(collection(db, 'learning_curriculums'), curriculumData);
        return docRef.id;
    }

    /**
     * Get or create learning progress
     */
    async getProgress(curriculumId: string): Promise<LearningProgress | null> {
        const userId = this.getCurrentUserId();

        // Query for existing progress
        const q = query(
            collection(db, 'learning_progress'),
            where('userId', '==', userId),
            where('curriculumId', '==', curriculumId)
        );

        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return null;
        }

        const doc = querySnapshot.docs[0];
        const data = doc.data();

        return {
            userId: data.userId,
            curriculumId: data.curriculumId,
            completedUnits: data.completedUnits || [],
            currentUnitId: data.currentUnitId || null,
            tags: data.tags || [],
            totalTimeMinutes: data.totalTimeMinutes || 0,
            correctRate: data.correctRate || 0,
            lastUpdated: data.updatedAt?.toDate() || new Date()
        };
    }

    /**
     * Update learning progress
     */
    async updateProgress(progress: LearningProgress): Promise<void> {
        const userId = this.getCurrentUserId();

        // Find existing progress document
        const q = query(
            collection(db, 'learning_progress'),
            where('userId', '==', userId),
            where('curriculumId', '==', progress.curriculumId)
        );

        const querySnapshot = await getDocs(q);

        const progressData = {
            userId,
            curriculumId: progress.curriculumId,
            completedUnits: progress.completedUnits,
            currentUnitId: progress.currentUnitId,
            tags: progress.tags,
            totalTimeMinutes: progress.totalTimeMinutes,
            correctRate: progress.correctRate,
            updatedAt: serverTimestamp()
        };

        if (querySnapshot.empty) {
            // Create new progress document
            await addDoc(collection(db, 'learning_progress'), progressData);
        } else {
            // Update existing document
            const docRef = doc(db, 'learning_progress', querySnapshot.docs[0].id);
            await setDoc(docRef, progressData, { merge: true });
        }
    }

    /**
     * Save company feedback
     */
    async saveFeedback(feedback: Omit<CompanyFeedback, 'userId' | 'collectedAt'>): Promise<void> {
        const userId = this.getCurrentUserId();

        const feedbackData = {
            userId,
            companyId: feedback.companyId || null,
            industry: feedback.industry,
            feedbackType: feedback.feedbackType,
            fieldName: feedback.fieldName,
            content: feedback.content,
            unitId: feedback.unitId,
            questionId: feedback.questionId,
            collectedAt: serverTimestamp()
        };

        await addDoc(collection(db, 'company_feedbacks'), feedbackData);
    }

    /**
     * Get user's learning setups
     */
    async getUserSetups(): Promise<any[]> {
        const userId = this.getCurrentUserId();

        const q = query(
            collection(db, 'learning_setups'),
            where('userId', '==', userId),
            orderBy('createdAt', 'desc')
        );

        const querySnapshot = await getDocs(q);

        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    }

    /**
     * Get curriculum by setup ID
     */
    async getCurriculumBySetupId(setupId: string): Promise<LearningCurriculum | null> {
        const userId = this.getCurrentUserId();

        const q = query(
            collection(db, 'learning_curriculums'),
            where('userId', '==', userId),
            where('setupId', '==', setupId)
        );

        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return null;
        }

        const data = querySnapshot.docs[0].data();

        return {
            id: data.id || querySnapshot.docs[0].id,
            title: data.title,
            description: data.description,
            totalUnits: data.totalUnits,
            estimatedHours: data.estimatedHours,
            modules: data.curriculum.modules
        };
    }

    /**
     * Get all feedbacks for analytics
     */
    async getAllFeedbacks(): Promise<any[]> {
        const userId = this.getCurrentUserId();

        const q = query(
            collection(db, 'company_feedbacks'),
            where('userId', '==', userId),
            orderBy('collectedAt', 'desc')
        );

        const querySnapshot = await getDocs(q);

        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    }

    /**
     * Get curriculum by ID
     */
    async getCurriculumById(curriculumId: string): Promise<LearningCurriculum | null> {
        const docRef = doc(db, 'learning_curriculums', curriculumId);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            return null;
        }

        const data = docSnap.data();

        return {
            id: docSnap.id,
            title: data.title,
            description: data.description,
            totalUnits: data.totalUnits,
            estimatedHours: data.estimatedHours,
            modules: data.curriculum.modules
        };
    }
}

// Export singleton instance
export const learningService = new LearningService();
