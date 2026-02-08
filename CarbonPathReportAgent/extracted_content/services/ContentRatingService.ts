import { db } from './firebase';
import { collection, addDoc, query, where, getDocs, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { ContentRating, QualityMetrics } from '../types/learningTypes';

export class ContentRatingService {
    private static RATING_COLLECTION = 'content_ratings';
    private static METRICS_COLLECTION = 'content_quality_metrics';

    /**
     * Save content rating
     */
    static async saveRating(rating: Omit<ContentRating, 'createdAt'>): Promise<string> {
        try {
            const ratingData = {
                ...rating,
                createdAt: serverTimestamp()
            };

            const docRef = await addDoc(collection(db, this.RATING_COLLECTION), ratingData);
            console.log('[ContentRatingService] Rating saved:', docRef.id);

            // Update quality metrics
            await this.updateQualityMetrics(rating.unitTopic);

            return docRef.id;
        } catch (error) {
            console.error('[ContentRatingService] Error saving rating:', error);
            throw error;
        }
    }

    /**
     * Get all ratings for a unit topic
     */
    static async getUnitRatings(unitTopic: string): Promise<ContentRating[]> {
        try {
            const q = query(
                collection(db, this.RATING_COLLECTION),
                where('unitTopic', '==', unitTopic)
            );

            const querySnapshot = await getDocs(q);
            const ratings: ContentRating[] = [];

            querySnapshot.forEach((doc) => {
                const data = doc.data();
                ratings.push({
                    ...data,
                    createdAt: data.createdAt?.toDate()
                } as ContentRating);
            });

            return ratings;
        } catch (error) {
            console.error('[ContentRatingService] Error getting ratings:', error);
            throw error;
        }
    }

    /**
     * Update quality metrics for a unit
     */
    private static async updateQualityMetrics(unitTopic: string): Promise<void> {
        try {
            const ratings = await this.getUnitRatings(unitTopic);

            if (ratings.length === 0) return;

            const avgRatings = {
                clarity: this.average(ratings.map(r => r.ratings.clarity)),
                relevance: this.average(ratings.map(r => r.ratings.relevance)),
                depth: this.average(ratings.map(r => r.ratings.depth)),
                usefulness: this.average(ratings.map(r => r.ratings.usefulness))
            };

            const lowRatingCount = ratings.filter(r =>
                Object.values(r.ratings).some(score => score < 3)
            ).length;

            const overallAvg = Object.values(avgRatings).reduce((a, b) => a + b, 0) / 4;
            const needsImprovement = overallAvg < 3.5 || lowRatingCount > ratings.length * 0.3;

            const metrics: Omit<QualityMetrics, 'lastUpdated'> = {
                unitTopic,
                avgRatings,
                totalRatings: ratings.length,
                lowRatingCount,
                needsImprovement
            };

            const metricsDocRef = doc(db, this.METRICS_COLLECTION, unitTopic);
            await setDoc(metricsDocRef, {
                ...metrics,
                lastUpdated: serverTimestamp()
            });

            console.log('[ContentRatingService] Metrics updated for:', unitTopic);
        } catch (error) {
            console.error('[ContentRatingService] Error updating metrics:', error);
            // Don't throw, as this is a background operation
        }
    }

    /**
     * Get quality metrics for a unit
     */
    static async getQualityMetrics(unitTopic: string): Promise<QualityMetrics | null> {
        try {
            const docRef = doc(db, this.METRICS_COLLECTION, unitTopic);
            const docSnap = await getDocs(query(collection(db, this.METRICS_COLLECTION), where('unitTopic', '==', unitTopic)));

            if (!docSnap.empty) {
                const data = docSnap.docs[0].data();
                return {
                    ...data,
                    lastUpdated: data.lastUpdated?.toDate()
                } as QualityMetrics;
            }

            return null;
        } catch (error) {
            console.error('[ContentRatingService] Error getting metrics:', error);
            return null;
        }
    }

    /**
     * Get all low-quality units
     */
    static async getLowQualityUnits(): Promise<string[]> {
        try {
            const q = query(
                collection(db, this.METRICS_COLLECTION),
                where('needsImprovement', '==', true)
            );

            const querySnapshot = await getDocs(q);
            const lowQualityUnits: string[] = [];

            querySnapshot.forEach((doc) => {
                lowQualityUnits.push(doc.data().unitTopic);
            });

            return lowQualityUnits;
        } catch (error) {
            console.error('[ContentRatingService] Error getting low quality units:', error);
            return [];
        }
    }

    /**
     * Get approved user cases for a topic
     */
    static async getApprovedUserCases(unitTopic: string, industry?: string): Promise<any[]> {
        try {
            let q = query(
                collection(db, this.RATING_COLLECTION),
                where('unitTopic', '==', unitTopic),
                where('userCase.approvedForSharing', '==', true)
            );

            if (industry) {
                q = query(q, where('industry', '==', industry));
            }

            const querySnapshot = await getDocs(q);
            const cases: any[] = [];

            querySnapshot.forEach((doc) => {
                const data = doc.data();
                if (data.userCase) {
                    cases.push({
                        title: data.userCase.title,
                        description: data.userCase.description,
                        outcome: data.userCase.outcome,
                        industry: data.industry
                    });
                }
            });

            return cases;
        } catch (error) {
            console.error('[ContentRatingService] Error getting user cases:', error);
            return [];
        }
    }

    /**
     * Calculate average
     */
    private static average(numbers: number[]): number {
        if (numbers.length === 0) return 0;
        return numbers.reduce((a, b) => a + b, 0) / numbers.length;
    }
}
