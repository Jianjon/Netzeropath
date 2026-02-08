
import { BaseAgent } from './BaseAgent';
import { CurriculumArchitect } from './CurriculumArchitect';
import { ContentProductionTeam } from './ContentProductionTeam';
import { AssessmentSpecialist } from './AssessmentSpecialist';
import { LearningContext, LearningUnit, QuestionAnswer, UserProfile } from './types';
import { LearningSetup, LearningCurriculum } from '../../types/learningTypes';

export class AgentOrchestrator {
    private curriculumArchitect: CurriculumArchitect;
    private contentTeam: ContentProductionTeam;
    private assessmentSpecialist: AssessmentSpecialist;

    // State
    private context: LearningContext;

    constructor(apiKey: string, initialProfile: UserProfile) {
        this.curriculumArchitect = new CurriculumArchitect(apiKey);
        this.contentTeam = new ContentProductionTeam(apiKey);
        this.assessmentSpecialist = new AssessmentSpecialist(apiKey);

        this.context = {
            userProfile: initialProfile,
            completedUnits: [],
            chatHistory: [],
            tags: []
        };
    }

    public updateProfile(profile: UserProfile) {
        this.context.userProfile = { ...this.context.userProfile, ...profile };
    }

    public getContext(): LearningContext {
        return this.context;
    }

    public async generateCurriculum(setup: LearningSetup): Promise<LearningCurriculum> {
        const curriculum = await this.curriculumArchitect.generateFullCurriculum(setup);
        this.context.curriculum = curriculum;
        return curriculum;
    }

    /**
     * Generate diagnostic questions for the setup wizard
     */
    public async generateDiagnosticQuestions(setup: Partial<LearningSetup>): Promise<any[]> {
        return this.curriculumArchitect.generateDiagnosticQuestions(setup);
    }

    /**
     * Start the learning journey.
     * Generates the first unit based on the curriculum.
     */
    public async startJourney(): Promise<LearningUnit> {
        let nextTopic: any;

        if (this.context.curriculum && this.context.curriculum.modules.length > 0) {
            // Deterministic: Get the first unit of the first module
            const firstModule = this.context.curriculum.modules[0];
            if (firstModule.units.length > 0) {
                const firstUnit = firstModule.units[0];
                nextTopic = {
                    topic: firstUnit.title,
                    learningObjectives: firstUnit.learningObjectives,
                    difficulty: firstUnit.difficulty,
                    focusAreas: ['theory'], // Default
                    reasoning: 'Starting the first unit of the curriculum'
                };
            }
        }

        // Fallback if no curriculum or empty
        if (!nextTopic) {
            nextTopic = await this.curriculumArchitect.planNextStep(this.context);
        }

        // 2. Content Team produces the content
        try {
            console.log('[AgentOrchestrator] Requesting content for topic:', nextTopic.topic);
            const unit = await this.contentTeam.produceUnit(nextTopic, this.context);
            return unit;
        } catch (error) {
            console.error('[AgentOrchestrator] Failed to produce unit:', error);
            throw error;
        }
    }

    /**
     * Submit an answer for the current unit and get the next unit.
     */
    public async submitAnswer(unitId: string, unitTitle: string, answer: QuestionAnswer): Promise<LearningUnit> {
        // 1. Update Context with the answer
        this.context.completedUnits.push({
            unitId,
            title: unitTitle,
            answers: [answer],
            timestamp: new Date()
        });

        // 2. Assessment Specialist analyzes the answer to update tags/insights
        const insights = await this.assessmentSpecialist.analyzeAnswer(answer, this.context);
        this.context.tags = [...new Set([...this.context.tags, ...insights.newTags])];

        // 3. Determine Next Step
        let nextTopic: any;

        if (this.context.curriculum) {
            // Find the next unit in the curriculum
            nextTopic = this.findNextUnit(unitId);
        }

        if (!nextTopic) {
            // Fallback to dynamic planning
            nextTopic = await this.curriculumArchitect.planNextStep(this.context);
        }

        // 4. Content Team produces the next unit
        const nextUnit = await this.contentTeam.produceUnit(nextTopic, this.context);

        return nextUnit;
    }

    private findNextUnit(currentUnitId: string): any | null {
        if (!this.context.curriculum) return null;

        let foundCurrent = false;

        for (const module of this.context.curriculum.modules) {
            for (const unit of module.units) {
                if (foundCurrent) {
                    return {
                        topic: unit.title,
                        learningObjectives: unit.learningObjectives,
                        difficulty: unit.difficulty,
                        focusAreas: ['practical'], // Default
                        reasoning: 'Proceeding to next unit in curriculum'
                    };
                }
                if (unit.unitId === currentUnitId) {
                    foundCurrent = true;
                }
            }
        }
        return null;
    }

    /**
     * Handle chat interaction (Teaching Assistant role)
     */
    public async chat(message: string): Promise<string> {
        // Add user message to history
        this.context.chatHistory.push({ role: 'user', content: message, timestamp: new Date() });

        // Use Content Team (or a specific TA agent) to answer
        // For now, we can use the ContentTeam's TA capability
        const reply = await this.contentTeam.answerQuestion(message, this.context);

        // Add assistant reply to history
        this.context.chatHistory.push({ role: 'assistant', content: reply, timestamp: new Date() });

        return reply;
    }
}
