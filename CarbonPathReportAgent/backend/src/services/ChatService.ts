import { firestore } from '../config/firebase';

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
}

export class ChatService {
    private collectionName = 'tcfd_projects';

    /**
     * Save a chat message to Firestore
     */
    async saveMessage(projectId: string, message: ChatMessage): Promise<void> {
        try {
            await firestore
                .collection(this.collectionName)
                .doc(projectId)
                .collection('chat_history')
                .doc(message.id)
                .set(message);
        } catch (error) {
            console.error('[ChatService] Failed to save message:', error);
            throw error;
        }
    }

    /**
     * Get chat history for a project
     */
    async getHistory(projectId: string): Promise<ChatMessage[]> {
        try {
            const snapshot = await firestore
                .collection(this.collectionName)
                .doc(projectId)
                .collection('chat_history')
                .orderBy('timestamp', 'asc')
                .get();

            return snapshot.docs.map(doc => doc.data() as ChatMessage);
        } catch (error) {
            console.error('[ChatService] Failed to get history:', error);
            return [];
        }
    }
}

export const chatService = new ChatService();
