// services/geminiService.ts
import { GoogleGenerativeAI, SchemaType, Schema } from "@google/generative-ai";
import type { UserProfile, SurveyQuestion, SurveyAnswer, Course, CourseNode, InteractionBlock, UnitAnswers } from '../types';
import { courseTemplates } from './courseTemplates';
import { AIConfig } from "../../../config/aiConfig";

// Use centralized key management
const apiKey = AIConfig.getApiKey();

const genAI = new GoogleGenerativeAI(apiKey);
const modelName = AIConfig.MODEL_NAME; // Use a consistent model

const surveySchema: Schema = {
    type: SchemaType.ARRAY,
    items: {
        type: SchemaType.OBJECT,
        properties: {
            questionText: { type: SchemaType.STRING },
            options: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
        },
        required: ['questionText', 'options'],
    },
};

const interactionBlocksSchema: Schema = {
    type: SchemaType.ARRAY,
    items: {
        type: SchemaType.OBJECT,
        properties: {
            learningFocus: {
                type: SchemaType.ARRAY,
                description: "An array of 2-3 distinct learning points, each with a title and content. This breaks down the main topic into smaller, digestible chunks.",
                items: {
                    type: SchemaType.OBJECT,
                    properties: {
                        title: { type: SchemaType.STRING, description: "A short, clear title for this learning point (e.g., '為何重要', '核心概念', '實際應用')." },
                        content: { type: SchemaType.STRING, description: "The detailed teaching content for this point in Markdown format. Should be 1-2 paragraphs and can include lists or examples." }
                    },
                    required: ['title', 'content']
                }
            },
            prompt: {
                type: SchemaType.OBJECT,
                properties: {
                    questionText: { type: SchemaType.STRING, description: "A question asking the user to apply the concept to their company." },
                    options: {
                        type: SchemaType.ARRAY,
                        items: {
                            type: SchemaType.OBJECT,
                            properties: {
                                value: { type: SchemaType.STRING, description: "The concise text for the multiple-choice option." },
                                explanation: { type: SchemaType.STRING, description: "A detailed explanation of what this option means in the user's specific context. This is a key teaching element." }
                            },
                            required: ['value', 'explanation']
                        }
                    },
                    allowCustomInput: { type: SchemaType.BOOLEAN, description: "Set to true if a custom text input option should be available." }
                },
                required: ['questionText', 'options', 'allowCustomInput'],
            },
            glossary: {
                type: SchemaType.ARRAY,
                description: "A list of 2-4 key terms from the educational content with their definitions.",
                items: {
                    type: SchemaType.OBJECT,
                    properties: {
                        term: { type: SchemaType.STRING, description: "The key term, exactly as it appears bolded in the text." },
                        definition: { type: SchemaType.STRING, description: "A concise, clear definition of the term." }
                    },
                    required: ['term', 'definition']
                }
            }
        },
        required: ['learningFocus', 'prompt', 'glossary'],
    },
    description: "An array of 1-2 interactive blocks. Each block first teaches concepts in small chunks, then asks a multiple-choice question where each option is also explained."
};


export const generateInitialSurvey = async (userProfile: UserProfile): Promise<SurveyQuestion[]> => {
    const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: surveySchema,
        }
    });

    const prompt = `
        As an AI course setup assistant, generate a 10-question multiple-choice survey for the user.

        **Objective:** Understand the user's practical company context, NOT their theoretical knowledge of the topic.
        **Question Style:**
        - Simple for someone who knows their company but is new to the topic.
        - Avoid technical jargon from the standard.
        - Focus on practical aspects. For "ISO 14064-1", ask about energy, vehicles. For "ISO 50001", ask about energy monitoring. For "Sustainable Procurement", ask about suppliers.

        **User Profile:**
        - Topic: "${userProfile.topic}"
        - Role: ${userProfile.role}
        - Experience: ${userProfile.experience}
        - Goal: ${userProfile.goal || '未提供'}

        **Output:** A JSON array of questions conforming to the provided schema.
    `;

    const result = await AIConfig.generateContentWithRetry(genAI, {
        model: modelName,
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: surveySchema,
        },
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
    });
    return JSON.parse(result.response.text());
};

export const generateCourseOutline = async (userProfile: UserProfile, surveyAnswers: SurveyAnswer[]): Promise<Course> => {
    const baseCourseTemplate = courseTemplates[userProfile.topic];

    const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
            responseMimeType: "application/json",
        }
    });

    // Determine depth instruction based on user preference
    let depthInstruction = "";
    let maxDepth = 2;
    switch (userProfile.depth) {
        case 'basic':
            depthInstruction = "Create a simple 2-level structure (Chapter -> Unit). Focus on the essentials.";
            maxDepth = 2;
            break;
        case 'detailed':
            depthInstruction = "Create a deep, comprehensive 4-level structure (Chapter -> Section -> Topic -> Unit). Break down complex topics into granular details.";
            maxDepth = 4;
            break;
        case 'standard':
        default:
            depthInstruction = "Create a standard 3-level structure (Chapter -> Section -> Unit). Balance breadth and depth.";
            maxDepth = 3;
            break;
    }

    const prompt = `
        You are a senior curriculum architect AI. Your task is to design a hierarchical course outline for **${userProfile.topic}**.

        **User Profile:**
        - Role: ${userProfile.role}
        - Experience: ${userProfile.experience}
        - Goal: ${userProfile.goal || '未提供'}
        - Depth Preference: ${userProfile.depth} (${depthInstruction})

        **User's Company Background (from survey):**
        ${surveyAnswers.map(a => `- ${a.question}: ${a.answer}`).join('\n')}

        **Task:**
        Generate a nested JSON array representing the course structure.
        The structure should be a tree of nodes.
        
        **Node Structure:**
        Each node object must have:
        - "id": A unique string ID (e.g., "c1", "c1-s1", "c1-s1-u1").
        - "title": The title of the chapter/section/unit.
        - "description": A brief description of what this part covers.
        - "type": One of "chapter", "section", or "unit".
        - "children": An array of child nodes (optional, for chapters/sections).
        
        **Rules:**
        1. **Leaf Nodes:** The deepest nodes (leaves) must be of type "unit". These are the actual learning modules.
        2. **Depth:** Strictly follow the depth instruction: ${depthInstruction}.
        3. **Personalization:** Tailor the titles and structure to the user's role and company background.
        4. **Completeness:** Ensure the course covers the topic comprehensively but practically.

        **Output:**
        Return ONLY the JSON array of root nodes (Course).
    `;

    const result = await model.generateContent(prompt);
    const parsedCourse = JSON.parse(result.response.text());

    // Post-process to ensure required fields for the UI
    const processNode = (node: any, level: number): CourseNode => {
        return {
            id: node.id || `node-${Math.random().toString(36).substr(2, 9)}`,
            title: node.title,
            description: node.description,
            type: node.children && node.children.length > 0 ? (level === 0 ? 'chapter' : 'section') : 'unit',
            children: node.children ? node.children.map((child: any) => processNode(child, level + 1)) : undefined,
            isUnlocked: level === 0 && (!node.children || node.children.length === 0), // Unlock first node if it's a leaf? Logic handled in UI usually.
            isCompleted: false,
            interactionBlocks: undefined, // Content is not generated yet
        };
    };

    // Unlock the first leaf node
    const processedCourse = parsedCourse.map((node: any) => processNode(node, 0));

    // Helper to unlock the first leaf
    const unlockFirstLeaf = (nodes: CourseNode[]): boolean => {
        for (const node of nodes) {
            if (!node.children || node.children.length === 0) {
                node.isUnlocked = true;
                return true;
            }
            if (node.children && unlockFirstLeaf(node.children)) {
                return true;
            }
        }
        return false;
    };

    unlockFirstLeaf(processedCourse);

    return processedCourse;
};

export const generateNodeContent = async (
    userProfile: UserProfile,
    surveyAnswers: SurveyAnswer[],
    node: CourseNode,
    pathContext: string[] // Titles of parent nodes
): Promise<InteractionBlock[]> => {

    const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: interactionBlocksSchema,
        }
    });

    const prompt = `
        You are an expert AI tutor. Generate the learning content for the specific unit: "**${node.title}**".

        **Context:**
        - Path: ${pathContext.join(' > ')} > ${node.title}
        - Description: ${node.description}
        
        **User Profile:**
        - Topic: ${userProfile.topic}
        - Role: ${userProfile.role}
        - Experience: ${userProfile.experience}
        
        **Company Background:**
        ${surveyAnswers.map(a => `- ${a.question}: ${a.answer}`).join('\n')}

        **Task:**
        Generate 1-2 interaction blocks for this unit.
        Follow the standard educational format:
        1. **Learning Focus:** Teach the concept clearly using the user's context.
        2. **Prompt:** Ask a question to check understanding or apply the knowledge.
        3. **Glossary:** Define key terms.

        **Output:**
        A JSON array of interaction blocks conforming to the schema.
    `;

    const result = await model.generateContent(prompt);
    return JSON.parse(result.response.text());
};


export const generateFinalReport = async (
    userProfile: UserProfile,
    surveyAnswers: SurveyAnswer[],
    courseAnswers: UnitAnswers[], // This type might need update or we adapt the data
    onChunk: (chunk: string) => void
): Promise<void> => {

    // Adapt courseAnswers to text format for the prompt
    // Assuming courseAnswers now contains node IDs or titles
    const formattedCourseAnswers = courseAnswers.map(unitAnswer => {
        const title = unitAnswer.nodeTitle || `Unit ${unitAnswer.chapterIndex}-${unitAnswer.unitIndex}`;
        const answersText = unitAnswer.answers.map(ans =>
            `  - Question: ${ans.questionText}\n    - Answer: ${ans.selectedOption === '__custom__' ? ans.customText : ans.selectedOption}`
        ).join('\n');
        return `* Unit: ${title}\n${answersText}`;
    }).join('\n\n');

    const model = genAI.getGenerativeModel({ model: modelName });

    const prompt = `
        You are a top-tier senior consultant specializing in **${userProfile.topic}**.
        **Task:** Synthesize all user data into a final document.

        **User Profile:**
        - Topic: ${userProfile.topic}
        - Role: ${userProfile.role}
        - Goal: ${userProfile.goal || '未提供'}
        - Depth: ${userProfile.depth}

        **Company Background:**
        ${surveyAnswers.map(a => `- ${a.question}: ${a.answer}`).join('\n')}

        **User's Learning Progress:**
        ${formattedCourseAnswers}

        **Output:**
        Generate a comprehensive Markdown report/SOP based on the user's role and learning depth.
        If 'Student', make it a Study Guide.
        If 'Professional', make it an Action Plan/SOP.
    `;

    try {
        const result = await model.generateContentStream(prompt);
        for await (const chunk of result.stream) {
            onChunk(chunk.text());
        }
    } catch (error) {
        console.error("Error generating final report:", error);
        throw new Error("Failed to generate the final report. Please try again.");
    }
};

export async function* generateAssistantResponseStream(
    unitTitle: string,
    context: string,
    question: string
): AsyncGenerator<string> {
    const model = genAI.getGenerativeModel({ model: modelName });

    const prompt = `
        # ROLE: Teaching Assistant AI
        
        ## CONTEXT
        Unit: ${unitTitle}
        Content: ${context}

        ## USER QUESTION
        ${question}

        ## INSTRUCTION
        Answer the user's question based on the context. Be helpful and encouraging.
    `;

    try {
        const result = await model.generateContentStream(prompt);

        for await (const chunk of result.stream) {
            yield chunk.text();
        }
    } catch (error) {
        console.error("Error generating assistant response:", error);
        yield "抱歉，我現在遇到了一些技術問題，請稍後再試。";
    }
}
