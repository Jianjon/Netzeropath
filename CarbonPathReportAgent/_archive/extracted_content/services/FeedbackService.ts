import { db } from './firebase';
import { collection, addDoc } from 'firebase/firestore';
import { CompanyFeedback } from '../types/learningTypes';

export class FeedbackService {
    private static COLLECTION_NAME = 'company_feedbacks';

    /**
     * Save company feedback
     */
    static async saveFeedback(feedback: Omit<CompanyFeedback, 'collectedAt'>): Promise<void> {
        try {
            const feedbackData: CompanyFeedback = {
                ...feedback,
                collectedAt: new Date()
            };

            await addDoc(collection(db, this.COLLECTION_NAME), feedbackData);
            console.log('Feedback saved successfully');
        } catch (error) {
            console.error('Error saving feedback:', error);
            // We don't throw here to avoid blocking the user flow if feedback fails
        }
    }
}
