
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
        return this.curriculumArchitect.generateFullCurriculum(setup);
    }

    /**
     * Start the learning journey.
     * Generates the first unit based on the profile.
     */
    public async startJourney(): Promise<LearningUnit> {
        // 1. Architect decides the first topic
        const nextTopic = await this.curriculumArchitect.planNextStep(this.context);

        // 2. Content Team produces the content
        const unit = await this.contentTeam.produceUnit(nextTopic, this.context);

        return unit;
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

        // 3. Architect plans the next step based on updated context
        const nextTopic = await this.curriculumArchitect.planNextStep(this.context);

        // 4. Content Team produces the next unit
        const nextUnit = await this.contentTeam.produceUnit(nextTopic, this.context);

        return nextUnit;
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
