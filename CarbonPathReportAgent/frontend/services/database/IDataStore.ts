export interface IDataStore {
    // Generic CRUD
    get<T>(collection: string, id: string): Promise<T | null>;
    getAll<T>(collection: string): Promise<T[]>;
    create<T>(collection: string, id: string, data: T): Promise<void>;
    update<T>(collection: string, id: string, data: Partial<T>): Promise<void>;
    delete(collection: string, id: string): Promise<void>;

    // Querying (Simplified for now)
    query<T>(collection: string, field: string, operator: '==' | '!=' | '>' | '<' | '>=' | '<=' | 'array-contains', value: any): Promise<T[]>;

    // Sub-collection support (for Company-Centric model)
    getSubCollection<T>(parentCollection: string, parentId: string, subCollection: string): Promise<T[]>;
    addToSubCollection<T>(parentCollection: string, parentId: string, subCollection: string, id: string, data: T): Promise<void>;
}
