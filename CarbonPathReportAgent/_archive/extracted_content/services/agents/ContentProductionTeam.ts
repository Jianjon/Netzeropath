
import { BaseAgent } from './BaseAgent';
import { LearningContext, LearningUnit, LearningUnitContent, ContextualQuestion } from './types';
import { NextStepPlan } from './CurriculumArchitect';

export class ContentProductionTeam extends BaseAgent {

    public async produceUnit(plan: NextStepPlan, context: LearningContext): Promise<LearningUnit> {
        const model = this.getModel();

        const prompt = `
        You are the Content Production Team (Writer, Diagram Engineer, and Instructional Designer) for an elite AI Learning Platform specializing in ESG and Sustainability education.
        
        **Target Audience:**
        - Industry: ${context.userProfile.industry}
        - Role: Corporate Sustainability/ESG Professional
        - Learning Context: ${JSON.stringify(context.tags)}
        - Previous Units Completed: ${context.completedUnits.length}

        **Topic to Teach:**
        - Title: ${plan.topic}
        - Learning Objectives: ${plan.learningObjectives.join(', ')}
        - Focus Areas: ${plan.focusAreas.join(', ')}
        - Difficulty: ${plan.difficulty}
        - Reasoning: ${plan.reasoning}

        **Content Requirements:**
        
        1. **Language & Style**:
           - Use Traditional Chinese (繁體中文) exclusively
           - Notion-style formatting: clean, structured, professional
           - Use emojis strategically (🌟 💡 ⚠️ ✅ 📊) for visual appeal
           - Bold text for key terms and emphasis
           - Clear hierarchical headings (##, ###)

        2. **Content Structure** (Target: 2,000-3,000 characters):
           
           **A. Introduction (15%)**
           - Hook: Start with a compelling industry-specific scenario or statistic
           - Relevance: Explain why this matters to ${context.userProfile.industry} specifically
           - Preview: Brief overview of what will be covered
           
           **B. Core Concepts (30%)**
           - Define key terms clearly
           - Explain the "What" and "Why"
           - Use analogies relevant to ${context.userProfile.industry}
           - Include regulatory or standard references (e.g., GRI, TCFD, ISO)
           
           **C. Practical Application (35%)**
           - Step-by-step implementation guide
           - Industry-specific examples from ${context.userProfile.industry}
           - Common challenges and solutions
           - Tools and templates (mention Excel, software, calculators)
           - Data sources and where to find them
           
           **D. Visual Explanation (10%)**
           - MUST include at least ONE Mermaid.js diagram
           - Diagram should illustrate a process, workflow, or concept
           - Use clear labels in Traditional Chinese
           
           **E. Key Takeaways (10%)**
           - 3-5 bullet points summarizing main points
           - Actionable next steps
           - Quick reference checklist

        3. **Content Quality Guidelines**:
           - Be specific, not generic (use actual numbers, standards, examples)
           - Provide actionable advice, not just theory
           - Include real-world context from ${context.userProfile.industry}
           - Mention specific tools or software when relevant
           - Reference authoritative sources (GRI, CDP, TCFD, ISO standards)
           - Use tables or lists for comparisons or step-by-step guides

        4. **Formatting Standards**:
           - Use blockquotes (\u003e) for important callouts or warnings
           - Use **bold** for key terms and definitions
           - Use bullet points for lists
           - Use numbered lists for sequential steps
           - Use tables for comparisons or data
           - Code blocks with 'mermaid' language for diagrams

        5. **Industry-Specific Customization**:
           ${this.getIndustryGuidance(context.userProfile.industry)}

        **Assessment Question Requirements**:
        - Create ONE scenario-based question that:
          * Tests understanding of the core concept
          * Relates to a realistic ${context.userProfile.industry} scenario
          * Has 3-4 options with detailed explanations
          * Helps identify knowledge gaps or learning needs
        
        - Include enterprise feedback collection when appropriate:
          * For topics about implementation challenges
          * For topics about current practices
          * For topics about pain points or barriers

        **Output Format** (CRITICAL - Return ONLY valid JSON):
        {
            "title": "Engaging title in Traditional Chinese",
            "markdownContent": "Complete markdown content (2,000-3,000 characters)",
            "question": {
                "id": "unique_id_based_on_topic",
                "questionText": "Scenario-based question in Traditional Chinese",
                "type": "single",
                "options": [
                    {
                        "value": "option_1",
                        "label": "Option label",
                        "explanation": "Detailed explanation of why this option is correct/incorrect and what it implies"
                    }
                ],
                "contextHint": "Optional hint based on user's previous answers",
                "allowCustomInput": true,
                "feedbackCollection": {
                    "enabled": true,
                    "purpose": "pain_points",
                    "prompt": "請分享貴公司在此方面的具體挑戰或經驗（選填）：",
                    "fieldName": "topic_specific_feedback"
                }
            }
        }

        **Example Mermaid Diagram** (for reference):
        \`\`\`mermaid
        graph TD
            A[開始碳盤查] --> B[設定組織邊界]
            B --> C[識別排放源]
            C --> D[收集活動數據]
            D --> E[選擇排放係數]
            E --> F[計算排放量]
            F --> G[編製盤查報告]
        \`\`\`

        IMPORTANT: 
        - Generate content that is practical and actionable
        - Use specific examples from ${context.userProfile.industry}
        - Include numbers, standards, and references
        - Make it engaging and easy to understand
        - Ensure JSON is valid (no trailing commas, proper escaping)
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        try {
            const cleanJson = this.cleanJsonOutput(text);
            const parsed = JSON.parse(cleanJson);

            // Extract mermaid diagrams from markdown if they exist separately, 
            // but here we expect them embedded in the markdown string.
            // We can post-process if needed, but for now let's trust the markdown.

            return {
                id: Date.now().toString(),
                title: parsed.title,
                learningObjectives: plan.learningObjectives,
                content: {
                    markdown: parsed.markdownContent,
                    mermaidDiagrams: [] // We assume they are embedded in markdown for now
                },
                question: parsed.question
            };

        } catch (e) {
            console.error("Failed to produce content", e);
            throw new Error("Content generation failed");
        }
    }

    private getIndustryGuidance(industry: string): string {
        const guidanceMap: Record<string, string> = {
            '半導體製造': `
           - Focus on Scope 1 emissions from manufacturing processes (PFCs, SF6)
           - Highlight energy-intensive clean room operations
           - Mention water usage and chemical management
           - Reference TSMC, UMC sustainability practices as examples
           - Include semiconductor-specific emission factors`,

            '電子零組件': `
           - Emphasize supply chain (Scope 3) emissions
           - Focus on product lifecycle and circular economy
           - Mention conflict minerals and responsible sourcing
           - Reference RBA (Responsible Business Alliance) standards
           - Include examples from major OEMs and ODMs`,

            '光電業': `
           - Focus on energy consumption in display manufacturing
           - Highlight rare earth materials and recycling
           - Mention product energy efficiency (Energy Star)
           - Reference AUO, Innolux sustainability initiatives
           - Include display industry-specific metrics`,

            '電腦及周邊設備': `
           - Emphasize product carbon footprint (PCF)
           - Focus on e-waste and circular economy
           - Mention energy efficiency certifications (80 PLUS, EPEAT)
           - Reference Dell, HP sustainability programs
           - Include IT equipment lifecycle management`,

            '通信網路業': `
           - Focus on data center energy efficiency (PUE)
           - Highlight 5G infrastructure emissions
           - Mention renewable energy procurement
           - Reference telecom industry climate commitments
           - Include network equipment energy metrics`
        };

        return guidanceMap[industry] || `
           - Provide industry-relevant examples
           - Reference applicable regulations and standards
           - Include sector-specific best practices
           - Mention relevant industry associations
           - Use appropriate technical terminology`;
    }

    public async answerQuestion(userMessage: string, context: LearningContext): Promise<string> {
        const model = this.getModel();

        const prompt = `
        You are an expert AI ESG Consultant.
        User Question: "${userMessage}"
        
        Context:
        - Industry: ${context.userProfile.industry}
        - Current Progress: ${context.completedUnits.length} units completed.
        
        Answer in Traditional Chinese (繁體中文). Use Notion-style formatting (bullet points, bold text, emojis).
        Be concise but helpful.
        `;

        const result = await model.generateContent(prompt);
        return result.response.text();
    }
}
