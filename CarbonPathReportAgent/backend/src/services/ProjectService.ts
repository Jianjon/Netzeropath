import { firestore } from '../config/firebase';
import { ProjectContext } from '../types/ProjectContext';

export class ProjectService {
    private collectionName = 'projects';

    async getProject(projectId: string): Promise<ProjectContext | null> {
        try {
            const doc = await firestore.collection(this.collectionName).doc(projectId).get();
            if (!doc.exists) {
                return null;
            }
            return doc.data() as ProjectContext;
        } catch (error) {
            console.error('Error fetching project:', error);
            throw new Error('Failed to fetch project');
        }
    }

    async createProject(project: ProjectContext): Promise<string> {
        try {
            const docRef = firestore.collection(this.collectionName).doc(project.projectId);
            await docRef.set({
                ...project,
                createdAt: new Date(),
                updatedAt: new Date()
            });
            return project.projectId;
        } catch (error) {
            console.error('Error creating project:', error);
            throw new Error('Failed to create project');
        }
    }

    async updateProject(projectId: string, data: Partial<ProjectContext>): Promise<void> {
        try {
            await firestore.collection(this.collectionName).doc(projectId).update({
                ...data,
                updatedAt: new Date()
            });
        } catch (error) {
            console.error('Error updating project:', error);
            throw new Error('Failed to update project');
        }
    }
}

export const projectService = new ProjectService();
