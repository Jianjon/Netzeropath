import { IDataStore } from './IDataStore';

const PREFIX = 'netzeropath_db_';

export class LocalStorageStore implements IDataStore {

    private getKey(collection: string, id: string): string {
        return `${PREFIX}${collection}_${id}`;
    }

    private getSubCollectionKey(parentCollection: string, parentId: string, subCollection: string, id: string): string {
        return `${PREFIX}${parentCollection}_${parentId}_${subCollection}_${id}`;
    }

    private getManifestKey(collection: string): string {
        return `${PREFIX}manifest_${collection}`;
    }

    private getSubManifestKey(parentCollection: string, parentId: string, subCollection: string): string {
        return `${PREFIX}manifest_${parentCollection}_${parentId}_${subCollection}`;
    }

    private getManifest(key: string): string[] {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : [];
    }

    private updateManifest(key: string, id: string, action: 'add' | 'remove') {
        const ids = this.getManifest(key);
        if (action === 'add') {
            if (!ids.includes(id)) {
                ids.push(id);
                localStorage.setItem(key, JSON.stringify(ids));
            }
        } else {
            const newIds = ids.filter(existingId => existingId !== id);
            localStorage.setItem(key, JSON.stringify(newIds));
        }
    }

    async get<T>(collection: string, id: string): Promise<T | null> {
        const key = this.getKey(collection, id);
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : null;
    }

    async getAll<T>(collection: string): Promise<T[]> {
        const manifestKey = this.getManifestKey(collection);
        const ids = this.getManifest(manifestKey);
        const items: T[] = [];

        for (const id of ids) {
            const item = await this.get<T>(collection, id);
            if (item) items.push(item);
        }
        return items;
    }

    async create<T>(collection: string, id: string, data: T): Promise<void> {
        const key = this.getKey(collection, id);
        localStorage.setItem(key, JSON.stringify(data));
        this.updateManifest(this.getManifestKey(collection), id, 'add');
    }

    async update<T>(collection: string, id: string, data: Partial<T>): Promise<void> {
        const current = await this.get<T>(collection, id);
        if (current) {
            const updated = { ...current, ...data };
            const key = this.getKey(collection, id);
            localStorage.setItem(key, JSON.stringify(updated));
        } else {
            throw new Error(`Document ${collection}/${id} does not exist`);
        }
    }

    async delete(collection: string, id: string): Promise<void> {
        const key = this.getKey(collection, id);
        localStorage.removeItem(key);
        this.updateManifest(this.getManifestKey(collection), id, 'remove');
    }

    async query<T>(collection: string, field: string, operator: string, value: any): Promise<T[]> {
        const all = await this.getAll<T>(collection);
        return all.filter((item: any) => {
            const itemValue = item[field];
            switch (operator) {
                case '==': return itemValue === value;
                case '!=': return itemValue !== value;
                case '>': return itemValue > value;
                case '<': return itemValue < value;
                case '>=': return itemValue >= value;
                case '<=': return itemValue <= value;
                case 'array-contains': return Array.isArray(itemValue) && itemValue.includes(value);
                default: return false;
            }
        });
    }

    async getSubCollection<T>(parentCollection: string, parentId: string, subCollection: string): Promise<T[]> {
        const manifestKey = this.getSubManifestKey(parentCollection, parentId, subCollection);
        const ids = this.getManifest(manifestKey);
        const items: T[] = [];

        for (const id of ids) {
            const key = this.getSubCollectionKey(parentCollection, parentId, subCollection, id);
            const stored = localStorage.getItem(key);
            if (stored) items.push(JSON.parse(stored));
        }
        return items;
    }

    async addToSubCollection<T>(parentCollection: string, parentId: string, subCollection: string, id: string, data: T): Promise<void> {
        const key = this.getSubCollectionKey(parentCollection, parentId, subCollection, id);
        localStorage.setItem(key, JSON.stringify(data));
        this.updateManifest(this.getSubManifestKey(parentCollection, parentId, subCollection), id, 'add');
    }
}
