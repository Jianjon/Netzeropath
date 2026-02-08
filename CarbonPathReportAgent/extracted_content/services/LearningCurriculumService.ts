import { db } from './firebase';
import { doc, setDoc, getDoc, collection, addDoc, query, where, getDocs, deleteDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { LearningCurriculum } from '../types/learningTypes';

export interface LearningProgress {
    userId: string;
    curriculumId: string;
    completedUnits: string[];
    currentUnitId: string;
    lastAccessedAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

export class LearningCurriculumService {
    private static CURRICULUM_COLLECTION = 'learning_curriculums';
    private static PROGRESS_COLLECTION = 'learning_progress';

    /**
     * Save a generated curriculum to Firestore
     */
    static async saveCurriculum(
        userId: string,
        setupId: string,
        curriculum: LearningCurriculum
    ): Promise<string> {
        try {
            // Bypass for Test User (Simulation)
            if (userId === 'Test User' || userId === 'User') {
                console.warn('Bypassing Firestore saveCurriculum for Test User');
                return 'test-curriculum-id-' + Date.now();
            }

            const curriculumData = {
                ...curriculum,
                userId,
                setupId,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            };

            const docRef = await addDoc(collection(db, this.CURRICULUM_COLLECTION), curriculumData);
            console.log('[LearningCurriculumService] Curriculum saved with ID:', docRef.id);
            return docRef.id;
        } catch (error) {
            console.error('[LearningCurriculumService] Error saving curriculum:', error);
            throw error;
        }
    }

    /**
     * Get a specific curriculum by ID
     */
    static async getCurriculum(curriculumId: string): Promise<LearningCurriculum | null> {
        try {
            const docRef = doc(db, this.CURRICULUM_COLLECTION, curriculumId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                return { ...docSnap.data(), id: docSnap.id } as LearningCurriculum;
            } else {
                return null;
            }
        } catch (error) {
            console.error('[LearningCurriculumService] Error getting curriculum:', error);
            throw error;
        }
    }

    /**
     * Get all curriculums for a user
     */
    static async getUserCurriculums(userId: string): Promise<(LearningCurriculum & { firestoreId: string })[]> {
        try {
            const q = query(
                collection(db, this.CURRICULUM_COLLECTION),
                where('userId', '==', userId)
            );

            const querySnapshot = await getDocs(q);
            const curriculums: (LearningCurriculum & { firestoreId: string })[] = [];

            querySnapshot.forEach((doc) => {
                curriculums.push({
                    ...doc.data() as LearningCurriculum,
                    firestoreId: doc.id
                });
            });

            console.log('[LearningCurriculumService] Found', curriculums.length, 'curriculums for user');
            return curriculums;
        } catch (error) {
            console.error('[LearningCurriculumService] Error getting user curriculums:', error);
            throw error;
        }
    }

    /**
     * Delete a curriculum
     */
    static async deleteCurriculum(curriculumId: string): Promise<void> {
        try {
            const docRef = doc(db, this.CURRICULUM_COLLECTION, curriculumId);
            await deleteDoc(docRef);

            // Also delete associated progress
            await this.deleteProgress(curriculumId);

            console.log('[LearningCurriculumService] Curriculum deleted:', curriculumId);
        } catch (error) {
            console.error('[LearningCurriculumService] Error deleting curriculum:', error);
            throw error;
        }
    }

    /**
     * Save learning progress
     */
    static async saveProgress(
        userId: string,
        curriculumId: string,
        completedUnits: string[],
        currentUnitId: string
    ): Promise<void> {
        try {
            // Bypass for Test User (Simulation)
            if (userId === 'Test User' || userId === 'User') {
                console.warn('Bypassing Firestore saveProgress for Test User');
                return;
            }

            // Use userId_curriculumId as document ID for easy lookup
            const progressId = `${userId}_${curriculumId}`;
            const docRef = doc(db, this.PROGRESS_COLLECTION, progressId);

            const progressData = {
                userId,
                curriculumId,
                completedUnits,
                currentUnitId,
                lastAccessedAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            };

            // Check if progress exists
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                await updateDoc(docRef, progressData);
            } else {
                await setDoc(docRef, {
                    ...progressData,
                    createdAt: serverTimestamp()
                });
            }

            console.log('[LearningCurriculumService] Progress saved for curriculum:', curriculumId);
        } catch (error) {
            console.error('[LearningCurriculumService] Error saving progress:', error);
            throw error;
        }
    }

    /**
     * Get learning progress for a curriculum
     */
    static async getProgress(userId: string, curriculumId: string): Promise<LearningProgress | null> {
        try {
            const progressId = `${userId}_${curriculumId}`;
            const docRef = doc(db, this.PROGRESS_COLLECTION, progressId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data();
                return {
                    ...data,
                    createdAt: data.createdAt?.toDate(),
                    updatedAt: data.updatedAt?.toDate(),
                    lastAccessedAt: data.lastAccessedAt?.toDate()
                } as LearningProgress;
            } else {
                return null;
            }
        } catch (error) {
            console.error('[LearningCurriculumService] Error getting progress:', error);
            throw error;
        }
    }

    /**
     * Delete progress for a curriculum (used when deleting curriculum)
     */
    private static async deleteProgress(curriculumId: string): Promise<void> {
        try {
            const q = query(
                collection(db, this.PROGRESS_COLLECTION),
                where('curriculumId', '==', curriculumId)
            );

            const querySnapshot = await getDocs(q);
            const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
            await Promise.all(deletePromises);

            console.log('[LearningCurriculumService] Progress deleted for curriculum:', curriculumId);
        } catch (error) {
            console.error('[LearningCurriculumService] Error deleting progress:', error);
            // Don't throw, as this is a cleanup operation
        }
    }
}
