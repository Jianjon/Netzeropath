import { Request, Response } from 'express';
import { projectService } from '../services/ProjectService';

export class ProjectController {

    // Get Project
    public getProject = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            if (!projectId) {
                return res.status(400).json({ error: 'Project ID is required' });
            }

            const project = await projectService.getProject(projectId);
            if (!project) {
                return res.status(404).json({ error: 'Project not found' });
            }

            res.status(200).json(project);
        } catch (error: any) {
            console.error('[ProjectController] Error fetching project:', error);
            res.status(500).json({ error: error.message || 'Internal Server Error' });
        }
    };

    // Create Project
    public createProject = async (req: Request, res: Response) => {
        try {
            const projectData = req.body;
            if (!projectData.projectId || !projectData.companyProfile) {
                return res.status(400).json({ error: 'Invalid project data' });
            }

            const projectId = await projectService.createProject(projectData);
            res.status(201).json({ projectId, message: 'Project created successfully' });
        } catch (error: any) {
            console.error('[ProjectController] Error creating project:', error);
            res.status(500).json({ error: error.message || 'Internal Server Error' });
        }
    };

    // Update Project
    public updateProject = async (req: Request, res: Response) => {
        try {
            const { projectId } = req.params;
            const data = req.body;

            if (!projectId) {
                return res.status(400).json({ error: 'Project ID is required' });
            }

            await projectService.updateProject(projectId, data);
            res.status(200).json({ message: 'Project updated successfully' });
        } catch (error: any) {
            console.error('[ProjectController] Error updating project:', error);
            res.status(500).json({ error: error.message || 'Internal Server Error' });
        }
    };
}
