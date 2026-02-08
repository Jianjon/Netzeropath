import { IDataStore } from './IDataStore';
import { FirestoreStore } from './FirestoreStore';
import { LocalStorageStore } from './LocalStorageStore';

export class DataStoreFactory {
    private static instance: IDataStore;

    static getStore(): IDataStore {
        if (!this.instance) {
            // Check environment variable or config
            const useFirestore = import.meta.env.VITE_USE_FIRESTORE === 'true' || true; // Default to true for now as per user request to "start"

            if (useFirestore) {
                console.log('Using Firestore Data Store');
                this.instance = new FirestoreStore();
            } else {
                console.log('Using LocalStorage Data Store');
                this.instance = new LocalStorageStore();
            }
        }
        return this.instance;
    }
}
