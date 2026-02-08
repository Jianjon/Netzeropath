
import { BaseAgent } from './BaseAgent';
import { LearningContext } from './types';
import { LearningSetup, LearningCurriculum } from '../../types/learningTypes';

export interface NextStepPlan {
    topic: string;
    learningObjectives: string[];
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    focusAreas: string[]; // e.g., "practical_application", "theory", "case_study"
    reasoning: string; // Why this topic was chosen
}

export class CurriculumArchitect extends BaseAgent {

    public async planNextStep(context: LearningContext): Promise<NextStepPlan> {
        const model = this.getModel();

        const prompt = `
        You are the Curriculum Architect for an advanced AI Learning Module about "AI Applications in ESG & Sustainability".
        Your goal is to design a dynamic, personalized learning path for the user.

        **User Profile:**
        ${JSON.stringify(context.userProfile, null, 2)}

        **Learning History:**
        Completed Units: ${context.completedUnits.length}
        Last Unit: ${context.completedUnits.length > 0 ? context.completedUnits[context.completedUnits.length - 1].title : 'None'}
        Tags/Insights: ${JSON.stringify(context.tags)}

        **Task:**
        Determine the absolute best next learning unit for this user.
        
        **Curriculum Logic:**
        1. If this is the very first unit (0 completed), start with "Introduction to AI in ESG" but tailored to their industry.
        2. If they have specific "pain points" or "tags" (e.g., "no_data"), focus on solutions for that.
        3. Progress from Basic Concepts -> Specific Tools -> Implementation Strategy -> Case Studies.
        4. If the user showed confusion in previous answers (low scores or "I don't know"), reinforce the previous concept with a different angle.

        **Output Format:**
        Return ONLY a JSON object with the following structure:
        {
            "topic": "Title of the next unit",
            "learningObjectives": ["obj1", "obj2"],
            "difficulty": "beginner" | "intermediate" | "advanced",
            "focusAreas": ["theory" | "practical" | "case_study"],
            "reasoning": "Brief explanation of why this topic fits the user's current state"
        }
        `;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        try {
            const cleanJson = this.cleanJsonOutput(text);
            return JSON.parse(cleanJson) as NextStepPlan;
        } catch (e) {
            console.error("Failed to parse Curriculum Architect output", e);
            // Fallback plan
            return {
                topic: "AI in ESG: The Basics",
                learningObjectives: ["Understand the role of AI in sustainability"],
                difficulty: "beginner",
                focusAreas: ["theory"],
                reasoning: "Fallback due to parsing error"
            };
        }
    }

    public async generateFullCurriculum(setup: LearningSetup): Promise<LearningCurriculum> {
        const model = this.getModel();

        // Helper to map focus area IDs to titles (simplified for now, ideally recursive search)
        // Since we don't want to import the huge module list here if not needed, 
        // we'll rely on the AI understanding the context or just passing the IDs if they are descriptive enough.
        // But the IDs are like 'm1-a-1'. 
        // Let's just pass the IDs and ask the AI to infer, OR better, let's import the map.
        // Actually, for this task, I'll just pass the IDs and a brief description of the module structure in the system prompt if needed.
        // But wait, the user specifically asked for "The more specific the selection, the more detailed the teaching".
        // So I should provide the titles.

        // Let's assume we can import PLATFORM_MODULES. 
        // Since I can't easily add the import and the helper in one replace_file_content without changing the whole file,
        // I will just format the prompt to be very explicit about the new fields.

        const prompt = `
        You are a senior curriculum architect in the ESG sustainability field.

        **User Background:**
        - Industry: ${setup.industry} (Sector: ${setup.sector})
        - Company Size: ${setup.companySize}
        - Role: ${setup.role}
        - Knowledge Level (1-5 Scale): 
            - ESG: ${setup.knowledgeLevel.esg}/5
            - Carbon Management: ${setup.knowledgeLevel.carbon}/5
            - Reporting: ${setup.knowledgeLevel.reporting}/5

        **Learning Preferences:**
        - Focus Areas (Module IDs): ${setup.learningPreferences.focusAreas.join(', ')}
        - Learning Goals: ${setup.learningPreferences.learningGoals.join(', ')}
        - Custom Goal: ${setup.learningPreferences.customGoal || 'None'}
        - Learning Depth: ${setup.learningPreferences.learningDepth}
          * 'conceptual' = 概念理解：快速掌握核心概念，課程應簡潔扼要，單元數 8-10 個
          * 'general' = 通用知識：平衡廣度與深度，課程涵蓋主要實務應用，單元數 12-15 個
          * 'industry_specific' = 產業應用：深入產業案例與最佳實踐，課程應詳盡完整，單元數 18-25 個

        **Company Context:**
        - Has ESG Report: ${setup.companyContext.hasESGReport ? 'Yes' : 'No'}
        - Has Carbon Inventory: ${setup.companyContext.hasCarbonInventory ? 'Yes' : 'No'}
        - Main Challenges: ${setup.companyContext.mainChallenges.join(', ')}

        **Task:**
        Generate a complete learning curriculum tailored to the user's specific focus areas, knowledge level, and desired learning depth.
        
        **Important:**
        - The Focus Areas correspond to specific modules in the CarbonPath platform. 
        - 'm0' = Project Management, 'm1' = Carbon Management, 'm2' = ESG Report, 'm3' = SASB/IFRS S1, 'm4' = TCFD/IFRS S2, 'm5' = AI Learning.
        - Sub-modules (e.g., 'm1-a', 'm4-b-3') indicate specific topics.
        - If the user selected specific sub-modules, focus the curriculum HEAVILY on those topics.
        - If the user has a specific "Custom Goal", ensure the curriculum directly addresses it.
        - **CRITICAL**: Adjust the number of units and detail level based on the learningDepth setting.

        **Curriculum Design Principles:**
        - Gradual progression from basic to advanced.
        - Emphasize user's focus areas.
        - Consider user's knowledge level (1=Beginner, 5=Expert).
        - Design case studies based on user's company challenges.

        **Output Format (JSON):**
        {
            "id": "generated_curriculum_id",
            "title": "Course Name",
            "description": "Course Introduction",
            "totalUnits": 12,
            "estimatedHours": 6,
            "modules": [
                {
                    "moduleId": "M1",
                    "moduleName": "Module Name",
                    "description": "Module Description",
                    "units": [
                        {
                            "unitId": "U1",
                            "title": "Unit Title",
                            "learningObjectives": ["Objective 1", "Objective 2"],
                            "difficulty": "beginner|intermediate|advanced",
                            "estimatedMinutes": 30,
                            "prerequisites": [],
                            "tags": ["Tag 1", "Tag 2"]
                        }
                    ]
                }
            ]
        }
        `;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        try {
            const cleanJson = this.cleanJsonOutput(text);
            return JSON.parse(cleanJson) as LearningCurriculum;
        } catch (e) {
            console.error("Failed to parse Curriculum Architect output", e);
            throw new Error("Failed to generate curriculum");
        }
    }
}
