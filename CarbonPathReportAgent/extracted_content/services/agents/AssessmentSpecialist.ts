
import { BaseAgent } from './BaseAgent';
import { LearningContext, QuestionAnswer } from './types';

export interface AssessmentResult {
    newTags: string[];
    understandingLevel: 'low' | 'medium' | 'high';
    feedback: string;
}

export class AssessmentSpecialist extends BaseAgent {

    public async analyzeAnswer(answer: QuestionAnswer, context: LearningContext): Promise<AssessmentResult> {
        const model = this.getModel();

        const prompt = `
        You are an Assessment Specialist. Analyze the user's answer to the learning question.

        **Question:**
        ${answer.questionText}

        **User's Answer:**
        Selected: ${JSON.stringify(answer.selectedOptions)}
        Note: ${answer.userNote || 'None'}

        **User Context:**
        Industry: ${context.userProfile.industry}
        Current Tags: ${JSON.stringify(context.tags)}

        **Task:**
        1. Identify any new "tags" or attributes about the user based on this answer. 
           - Example: If they selected "We use Excel for everything", add tag "manual_data_process".
           - Example: If they selected "We have ISO 14064", add tag "has_iso_14064".
        2. Assess their understanding or maturity level implied by the answer.
        3. Provide brief feedback.

        **Output Format:**
        Return ONLY a JSON object:
        {
            "newTags": ["tag1", "tag2"],
            "understandingLevel": "low" | "medium" | "high",
            "feedback": "Internal feedback for the system"
        }
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        try {
            const cleanJson = this.cleanJsonOutput(text);
            return JSON.parse(cleanJson) as AssessmentResult;
        } catch (e) {
            console.error("Failed to parse Assessment Specialist output", e);
            return {
                newTags: [],
                understandingLevel: 'medium',
                feedback: 'Error parsing assessment'
            };
        }
    }
}
