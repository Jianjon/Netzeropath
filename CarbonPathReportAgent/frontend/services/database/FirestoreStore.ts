import {
    doc,
    getDoc,
    collection,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    DocumentData
} from 'firebase/firestore';
import { db } from '../firebase';
import { IDataStore } from './IDataStore';

export class FirestoreStore implements IDataStore {

    async get<T>(collectionName: string, id: string): Promise<T | null> {
        try {
            const docRef = doc(db, collectionName, id);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                return docSnap.data() as T;
            } else {
                return null;
            }
        } catch (error) {
            console.error(`Error getting document ${collectionName}/${id}:`, error);
            throw error;
        }
    }

    async getAll<T>(collectionName: string): Promise<T[]> {
        try {
            const querySnapshot = await getDocs(collection(db, collectionName));
            return querySnapshot.docs.map(doc => doc.data() as T);
        } catch (error) {
            console.error(`Error getting all documents from ${collectionName}:`, error);
            throw error;
        }
    }

    async create<T>(collectionName: string, id: string, data: T): Promise<void> {
        try {
            await setDoc(doc(db, collectionName, id), data as DocumentData);
        } catch (error) {
            console.error(`Error creating document ${collectionName}/${id}:`, error);
            throw error;
        }
    }

    async update<T>(collectionName: string, id: string, data: Partial<T>): Promise<void> {
        try {
            const docRef = doc(db, collectionName, id);
            await updateDoc(docRef, data as DocumentData);
        } catch (error) {
            console.error(`Error updating document ${collectionName}/${id}:`, error);
            throw error;
        }
    }

    async delete(collectionName: string, id: string): Promise<void> {
        try {
            await deleteDoc(doc(db, collectionName, id));
        } catch (error) {
            console.error(`Error deleting document ${collectionName}/${id}:`, error);
            throw error;
        }
    }

    async query<T>(collectionName: string, field: string, operator: '==' | '!=' | '>' | '<' | '>=' | '<=' | 'array-contains', value: any): Promise<T[]> {
        try {
            const q = query(collection(db, collectionName), where(field, operator, value));
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => doc.data() as T);
        } catch (error) {
            console.error(`Error querying ${collectionName}:`, error);
            throw error;
        }
    }

    async getSubCollection<T>(parentCollection: string, parentId: string, subCollectionName: string): Promise<T[]> {
        try {
            const subColRef = collection(db, parentCollection, parentId, subCollectionName);
            const querySnapshot = await getDocs(subColRef);
            return querySnapshot.docs.map(doc => doc.data() as T);
        } catch (error) {
            console.error(`Error getting subcollection ${parentCollection}/${parentId}/${subCollectionName}:`, error);
            throw error;
        }
    }

    async addToSubCollection<T>(parentCollection: string, parentId: string, subCollectionName: string, id: string, data: T): Promise<void> {
        try {
            const docRef = doc(db, parentCollection, parentId, subCollectionName, id);
            await setDoc(docRef, data as DocumentData);
        } catch (error) {
            console.error(`Error adding to subcollection ${parentCollection}/${parentId}/${subCollectionName}/${id}:`, error);
            throw error;
        }
    }
}
