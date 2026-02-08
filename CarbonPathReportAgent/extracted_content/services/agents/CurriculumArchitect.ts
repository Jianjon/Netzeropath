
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

    /**
     * Generate diagnostic questions for the setup wizard
     */
    public async generateDiagnosticQuestions(setup: Partial<LearningSetup>): Promise<any[]> {
        const model = this.getModel();

        const prompt = `
        You are an expert ESG Consultant conducting a needs assessment.
        Generate 10 diagnostic questions to understand the user's specific knowledge gaps.

        **User Context:**
        - Industry: ${setup.industry}
        - Role: ${setup.role}
        - Focus Areas: ${setup.learningPreferences?.focusAreas.join(', ')}
        - Learning Goals: ${setup.learningPreferences?.learningGoals.join(', ')}
        - Company Context: ${JSON.stringify(setup.companyContext)}

        **Requirements:**
        1. Generate EXACTLY 10 questions.
        2. ALL questions must be 'choice' type (single or multi-select). NO 'text' type questions.
        3. EVERY question must include an option "不清楚" or "不知道" (I don't know).
        4. **CRITICAL**: Questions must be EXCLUSIVELY about the selected 'Focus Areas'.
           - If the user selected 'Carbon Inventory' (carbon-inventory), ALL 10 questions must be about carbon inventory (e.g., boundaries, emission factors, activity data). DO NOT ask about general ESG or Reporting.
           - If the user selected 'ESG Reporting', focus ONLY on reporting standards and process.
           - Questions must be deeply relevant to the user's specific industry, role, and company context.
           - Do NOT ask generic questions like "What is your industry?" (we already know it).
           - Ask about specific operational challenges, data availability, or strategic goals relevant to their sector.
        5. Use Traditional Chinese (繁體中文).

        **Output Format:**
        Return ONLY a JSON array of objects:
        [
            {
                "id": "q1",
                "text": "Question text",
                "type": "choice",
                "options": ["Option 1", "Option 2", "Option 3", "不清楚"]
            }
        ]
        `;

        try {
            const result = await model.generateContent(prompt);
            const text = result.response.text();
            const cleanJson = this.cleanJsonOutput(text);
            return JSON.parse(cleanJson);
        } catch (error) {
            console.error("Failed to generate diagnostic questions:", error);
            if (error instanceof Error) {
                console.error("Error details:", error.message, error.stack);
            }

            // Dynamic Fallback based on Focus Area
            const focusAreas = setup.learningPreferences?.focusAreas || [];
            const isCarbon = focusAreas.some(f => f.startsWith('m1'));
            const isReport = focusAreas.some(f => f.startsWith('m2'));
            const isStandards = focusAreas.some(f => f.startsWith('m3') || f.startsWith('m4'));

            if (isCarbon) {
                return [
                    { id: 'q1', text: '請問貴公司目前碳盤查的主要範疇為何？', type: 'choice', options: ['僅範疇一 (直接排放)', '範疇一與二 (能源使用)', '包含範疇三 (供應鏈)', '尚未開始', '不清楚'] },
                    { id: 'q2', text: '貴公司是否有設置能源管理系統 (ISO 50001)？', type: 'choice', options: ['有，且持續運作', '有，但未落實', '無，但計畫導入', '無', '不清楚'] },
                    { id: 'q3', text: '目前使用的碳排係數來源為何？', type: 'choice', options: ['環保署係數表', 'IPCC 數據庫', '供應商提供', '尚未決定', '不清楚'] },
                    { id: 'q4', text: '貴公司是否有設定具體的減碳目標 (如 SBTi)？', type: 'choice', options: ['有，已通過 SBTi 審核', '有，內部自行設定', '研議中', '無', '不清楚'] },
                    { id: 'q5', text: '在收集活動數據 (如電費單、油單) 時面臨的最大困難？', type: 'choice', options: ['數據散落在不同部門', '缺乏數位化記錄', '數據格式不統一', '無明顯困難', '不清楚'] },
                    { id: 'q6', text: '是否需要針對特定產品計算碳足跡 (ISO 14067)？', type: 'choice', options: ['是，客戶強烈要求', '是，為了行銷需求', '否，目前以組織型盤查為主', '不清楚'] },
                    { id: 'q7', text: '貴公司對於「碳邊境稅 (CBAM)」的關注程度？', type: 'choice', options: ['高度關注，產品受影響', '中度關注，可能受影響', '低度關注', '不清楚'] },
                    { id: 'q8', text: '您希望本課程著重於哪一部分？', type: 'choice', options: ['盤查流程與邊界設定', '係數引用與計算實務', '盤查報告書撰寫', '查證應對技巧', '不清楚'] },
                    { id: 'q9', text: '貴公司是否有專責人員負責碳盤查？', type: 'choice', options: ['有專職人員', '由環安衛兼任', '由財會/人資兼任', '無', '不清楚'] },
                    { id: 'q10', text: '預計何時完成第一次盤查報告？', type: 'choice', options: ['3個月內', '6個月內', '1年內', '無具體時間表', '不清楚'] }
                ];
            } else if (isReport) {
                return [
                    { id: 'q1', text: '貴公司預計採用哪種永續報告準則？', type: 'choice', options: ['GRI 準則', 'SASB 準則', 'TCFD 架構', 'IFRS S1/S2', '不清楚'] },
                    { id: 'q2', text: '這是貴公司第幾次編製永續報告書？', type: 'choice', options: ['首次編製', '第 2-3 次', '第 4 次以上', '不清楚'] },
                    { id: 'q3', text: '目前在「重大性議題鑑別」遇到的困難？', type: 'choice', options: ['利害關係人問卷回收率低', '議題排序缺乏客觀標準', '無法對應到 GRI 指標', '無明顯困難', '不清楚'] },
                    { id: 'q4', text: '貴公司是否有成立永續委員會？', type: 'choice', options: ['有，由董事長/CEO 領導', '有，由高階主管領導', '無，由部門自行負責', '不清楚'] },
                    { id: 'q5', text: '報告書的數據收集方式為何？', type: 'choice', options: ['使用數位化系統', 'Excel 人工彙整', '紙本記錄', '不清楚'] },
                    { id: 'q6', text: '是否計畫取得第三方查證 (Assurance)？', type: 'choice', options: ['是，AA1000', '是，ISAE 3000', '否', '不清楚'] },
                    { id: 'q7', text: '您最希望加強哪部分的撰寫能力？', type: 'choice', options: ['GRI 指標對照', '氣候風險揭露 (TCFD)', '社會面績效呈現', '不清楚'] },
                    { id: 'q8', text: '貴公司是否為上市櫃公司？', type: 'choice', options: ['是，需強制揭露', '否，自願性揭露', '否，但客戶要求', '不清楚'] },
                    { id: 'q9', text: '報告書預計發布的時間點？', type: 'choice', options: ['每年 6 月前', '每年 9 月前', '無固定時間', '不清楚'] },
                    { id: 'q10', text: '是否需要整合財務報告 (Integrated Reporting)？', type: 'choice', options: ['是', '否', '考慮中', '不清楚'] }
                ];
            }

            // Default Fallback (General ESG)
            return [
                { id: 'q1', text: '請問貴公司目前在 ESG 領域面臨最大的挑戰是什麼？', type: 'choice', options: ['數據收集困難', '缺乏專業人才', '法規遵循壓力', '供應鏈管理不易', '不清楚'] },
                { id: 'q2', text: '您希望透過本課程解決什麼具體問題？', type: 'choice', options: ['建立基礎知識', '學習碳盤查實務', '撰寫永續報告書', '制定減碳策略', '不清楚'] },
                { id: 'q3', text: '貴公司是否有專責的 ESG 團隊？', type: 'choice', options: ['是，有專責部門', '否，由其他部門兼任', '籌備中', '不清楚'] },
                { id: 'q4', text: '貴公司目前的碳盤查進度為何？', type: 'choice', options: ['尚未開始', '已完成範疇一二盤查', '已完成範疇三盤查', '已取得第三方查證', '不清楚'] },
                { id: 'q5', text: '貴公司所屬產業類別？', type: 'choice', options: ['製造業', '服務業', '金融業', '科技業', '其他', '不清楚'] },
                { id: 'q6', text: '您對於目前國際永續準則（如 IFRS S1/S2）的了解程度？', type: 'choice', options: ['完全不了解', '略知一二', '熟悉', '非常精通', '不清楚'] },
                { id: 'q7', text: '貴公司是否有編製永續報告書的經驗？', type: 'choice', options: ['無', '有，依照 GRI 準則', '有，依照 SASB 準則', '有，依照 TCFD 架構', '不清楚'] },
                { id: 'q8', text: '您預計投入多少時間進行此學習計畫？', type: 'choice', options: ['每週 1-2 小時', '每週 3-5 小時', '每週 5 小時以上', '不清楚'] },
                { id: 'q9', text: '您最希望加強哪方面的實務能力？', type: 'choice', options: ['數據收集與計算', '報告書撰寫', '法規遵循與風險評估', '減碳策略制定', '不清楚'] },
                { id: 'q10', text: '是否有特定的供應鏈或客戶要求需要滿足？', type: 'choice', options: ['是，客戶要求提供碳數據', '是，需符合供應鏈規範', '否，目前無強制要求', '不清楚'] }
            ];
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

        // Determine curriculum structure based on depth
        // Map focus area IDs to titles for better AI understanding
        const focusAreaTitles = this.getFocusAreaTitles(setup.learningPreferences.focusAreas);
        const focusAreasStr = focusAreaTitles.join(', ');

        // Determine curriculum structure based on depth
        let structurePrompt = '';
        switch (setup.learningPreferences.learningDepth) {
            case 'conceptual': // Short
                structurePrompt = `
                **Structure Requirements (Short/Conceptual):**
                - Total Modules: 4-5
                - Units per Module: 4-5
                - Focus: High-level concepts, key definitions, and strategic importance.
                - Total Estimated Hours: 4-6 hours
                `;
                break;
            case 'general': // Medium
                structurePrompt = `
                **Structure Requirements (Medium/General):**
                - Total Modules: 6-8
                - Units per Module: 4-6
                - Focus: Balanced mix of theory, standard practices, and introduction to tools.
                - Total Estimated Hours: 8-12 hours
                `;
                break;
            case 'industry_specific': // Long
                structurePrompt = `
                **Structure Requirements (Long/Deep Dive):**
                - Total Modules: 8-10
                - Units per Module: 5-6
                - Focus: In-depth theory, detailed implementation steps, industry-specific case studies, and advanced troubleshooting.
                - Total Estimated Hours: 15-25 hours
                `;
                break;
            default:
                structurePrompt = `
                **Structure Requirements (Standard):**
                - Total Modules: 6-8
                - Units per Module: 4-6
                `;
        }

        const prompt = `
        You are a senior curriculum architect in the ESG sustainability field.
        
        **CRITICAL INSTRUCTION**: 
        You MUST generate a curriculum SPECIFIC to the user's Industry: "${setup.industry}" and Focus Areas: "${focusAreasStr}".
        - If the industry is "Education" (教育服務), ALL examples, case studies, and context MUST be about schools, universities, or educational institutions. DO NOT mention "Electronics", "Manufacturing", or "Factories".
        - If the Focus Area is "Carbon Management" (碳管理), the content MUST be technical (ISO 14064, GHG Protocol). DO NOT generate generic "What is ESG" content.

        **User Background:**
        - Industry: ${setup.industry} (Sector: ${setup.sector})
        - Company Size: ${setup.companySize}
        - Role: ${setup.role}
        - Knowledge Level (1-5 Scale): 
            - ESG: ${setup.knowledgeLevel.esg}/5
            - Carbon Management: ${setup.knowledgeLevel.carbon}/5
            - Reporting: ${setup.knowledgeLevel.reporting}/5
        
        **Learning Preferences:**
        - Focus Areas (IDs): ${setup.learningPreferences.focusAreas.join(', ')}
        - Focus Areas (Titles): ${focusAreasStr}
        - Goals: ${setup.learningPreferences.learningGoals.join(', ')}
        - Custom Goal: ${setup.learningPreferences.customGoal || 'None'}
        - Depth: ${setup.learningPreferences.learningDepth}
        
        ${structurePrompt}

        **Company Context:**
        - Has ESG Report: ${setup.companyContext.hasSustainabilityReport ? 'Yes' : 'No'}
        - Main Challenges: ${setup.companyContext.currentChallenges.join(', ')}

        **Detailed Questionnaire Answers:**
        ${Object.entries(setup.dynamicAnswers || {}).map(([key, value]) => `- ${key}: ${Array.isArray(value) ? value.join(', ') : value}`).join('\n')}

        **Task:**
        Design a comprehensive curriculum structure.

        **Curriculum Requirements:**
        1. **Structure**:
           - Create modules based on Focus Areas: ${focusAreasStr}.
           - Ensure logical progression: Foundation -> Implementation -> Advanced/Reporting.

        2. **Content Strategy**:
           - **STRICT ALIGNMENT**: The curriculum must be 100% focused on the selected 'Focus Areas' (${focusAreasStr}).
           - **NEGATIVE CONSTRAINT**: If the user selected a specific technical focus (e.g., Carbon Management), do NOT include generic 'ESG History', 'Introduction to Sustainability', or 'What is ESG' modules. Start directly with the technical foundation of the selected topic.
           - If 'Carbon Management' is selected, Module 1 MUST be 'Carbon Inventory Basics & Boundaries'. The entire curriculum must be about Carbon Inventory (ISO 14064-1, GHG Protocol).
           - **INDUSTRY TAILORING**: Tailor ALL examples to ${setup.industry}.
             - For Education: Focus on campus energy, lab safety, paper usage, student awareness.
             - For Manufacturing: Focus on process emissions, supply chain, raw materials.
           - Address the user's specific role (${setup.role}).
           - If "Carbon Management" is a focus, include ISO 14064-1 steps.
           - If "Reporting" is a focus, include GRI/SASB standards.

        3. **Output Format**:
        Return ONLY valid JSON matching this interface:
        {
            "modules": [
                {
                    "id": "mod_1",
                    "title": "Module Title",
                    "description": "Module Description",
                    "units": [
                        {
                            "id": "unit_1",
                            "title": "Unit Title",
                            "description": "Unit Description",
                            "estimatedDuration": "15 min",
                            "difficulty": "beginner",
                            "learningObjectives": ["obj1", "obj2"]
                        }
                    ]
                }
            ]
        }
        `;

        // Add timeout to prevent hanging
        const timeoutPromise = new Promise<any>((_, reject) =>
            setTimeout(() => reject(new Error('AI generation timed out')), 60000)
        );

        let text = '';

        try {
            console.log('[CurriculumArchitect] Generating curriculum with prompt (first 500 chars):', prompt.substring(0, 500));
            const result = await Promise.race([
                model.generateContent(prompt),
                timeoutPromise
            ]);

            const response = result.response;
            text = response.text();
            console.log('[CurriculumArchitect] Raw AI response (first 500 chars):', text.substring(0, 500));

            const cleanJson = this.cleanJsonOutput(text);
            console.log('[CurriculumArchitect] Cleaned JSON length:', cleanJson.length);

            const curriculum = JSON.parse(cleanJson) as LearningCurriculum;
            console.log('[CurriculumArchitect] Parsed curriculum (ID):', curriculum.id);

            // Validate curriculum structure
            if (!curriculum.modules || curriculum.modules.length === 0) {
                console.error('[CurriculumArchitect] Generated curriculum has no modules');
                throw new Error('Generated curriculum has no modules');
            }

            console.log('[CurriculumArchitect] Successfully generated curriculum with', curriculum.modules.length, 'modules');
            return curriculum;
        } catch (e) {
            console.error('[CurriculumArchitect] Failed to generate or parse curriculum:', e);
            if (text) {
                console.error('[CurriculumArchitect] Raw AI response:', text.substring(0, 500));
            }

            // Provide fallback curriculum template
            console.log('[CurriculumArchitect] Using fallback curriculum template');
            return this.getBasicCurriculumTemplate(setup);
        }
    }

    /**
     * Generate a basic curriculum template as fallback when AI generation fails
     */
    private getBasicCurriculumTemplate(setup: LearningSetup): LearningCurriculum {
        const focusAreas = setup.learningPreferences.focusAreas || [];
        const isCarbon = focusAreas.some(f => f.startsWith('m1'));
        const isReport = focusAreas.some(f => f.startsWith('m2'));
        const industry = setup.industry || '一般產業';

        let modules = [];

        if (isCarbon) {
            modules = [
                {
                    moduleId: 'M1',
                    moduleName: `${industry}碳盤查基礎與範疇界定`,
                    description: `建立${industry}碳盤查核心觀念，並學習如何界定組織邊界與營運邊界 (ISO 14064-1)`,
                    units: [
                        { unitId: 'U1-1', title: `${industry}溫室氣體盤查概論與標準`, learningObjectives: ['理解國際標準架構', '掌握盤查基本原則'], difficulty: 'beginner', estimatedMinutes: 30, tags: ['基礎', '標準'] },
                        { unitId: 'U1-2', title: '組織邊界設定：控制權法 vs 股權比例法', learningObjectives: ['學習界定組織邊界', '判斷盤查範圍'], difficulty: 'beginner', estimatedMinutes: 40, tags: ['實務', '邊界'] },
                        { unitId: 'U1-3', title: '營運邊界識別：範疇一、二、三定義', learningObjectives: ['區分直接與間接排放', '識別重大排放源'], difficulty: 'beginner', estimatedMinutes: 45, tags: ['實務', '範疇'] },
                        { unitId: 'U1-4', title: '基準年設定與盤查規劃', learningObjectives: ['選擇合適基準年', '制定盤查計畫'], difficulty: 'intermediate', estimatedMinutes: 30, tags: ['規劃', '管理'] }
                    ]
                },
                {
                    moduleId: 'M2',
                    moduleName: '排放源鑑別與活動數據收集',
                    description: '學習如何識別排放源並建立有效的數據收集機制',
                    units: [
                        { unitId: 'U2-1', title: '範疇一：固定與移動燃燒源鑑別', learningObjectives: ['識別鍋爐、發電機排放', '識別公務車輛排放'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['範疇一', '鑑別'] },
                        { unitId: 'U2-2', title: '範疇一：逸散排放源 (冷媒、化糞池) 盤點', learningObjectives: ['計算冷媒逸散量', '估算化糞池排放'], difficulty: 'advanced', estimatedMinutes: 45, tags: ['範疇一', '逸散'] },
                        { unitId: 'U2-3', title: '範疇二：外購電力與蒸氣數據收集', learningObjectives: ['讀取電費單數據', '處理分攤計算'], difficulty: 'intermediate', estimatedMinutes: 35, tags: ['範疇二', '電力'] },
                        { unitId: 'U2-4', title: '活動數據品質管理與證據留存', learningObjectives: ['建立數據留存規範', '確保數據可查證性'], difficulty: 'intermediate', estimatedMinutes: 30, tags: ['品管', '證據'] }
                    ]
                },
                {
                    moduleId: 'M3',
                    moduleName: '碳排放量計算與係數應用',
                    description: '掌握排放係數選用原則與計算公式，精準計算碳足跡',
                    units: [
                        { unitId: 'U3-1', title: '排放係數來源與選用原則 (IPCC, 環保署)', learningObjectives: ['認識係數資料庫', '選擇適當係數'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['計算', '係數'] },
                        { unitId: 'U3-2', title: 'GWP 值與二氧化碳當量 (CO2e) 換算', learningObjectives: ['理解 GWP 概念', '進行當量換算'], difficulty: 'beginner', estimatedMinutes: 30, tags: ['計算', 'GWP'] },
                        { unitId: 'U3-3', title: '碳排放量計算實務演練', learningObjectives: ['實際操作計算公式', '使用計算工具'], difficulty: 'advanced', estimatedMinutes: 60, tags: ['實作', '演練'] },
                        { unitId: 'U3-4', title: '不確定性評估基礎', learningObjectives: ['了解數據誤差來源', '評估計算不確定性'], difficulty: 'advanced', estimatedMinutes: 45, tags: ['進階', '評估'] }
                    ]
                },
                {
                    moduleId: 'M4',
                    moduleName: '盤查報告書撰寫與查證準備',
                    description: '學習撰寫符合規範的盤查報告書，並準備第三方查證',
                    units: [
                        { unitId: 'U4-1', title: '溫室氣體盤查報告書架構解析', learningObjectives: ['掌握報告書必備章節', '撰寫關鍵內容'], difficulty: 'intermediate', estimatedMinutes: 50, tags: ['報告', '撰寫'] },
                        { unitId: 'U4-2', title: '內部查證 (Internal Audit) 流程與技巧', learningObjectives: ['執行自我檢查', '發現並修正錯誤'], difficulty: 'advanced', estimatedMinutes: 45, tags: ['查證', '內稽'] },
                        { unitId: 'U4-3', title: '第三方查證 (Verification) 應對重點', learningObjectives: ['準備查證文件', '回應查證員提問'], difficulty: 'advanced', estimatedMinutes: 45, tags: ['查證', '外稽'] },
                        { unitId: 'U4-4', title: '盤查結果分析與減量目標設定', learningObjectives: ['分析熱點排放源', '設定科學減量目標'], difficulty: 'advanced', estimatedMinutes: 40, tags: ['分析', '減量'] }
                    ]
                }
            ];
        } else if (isReport) {
            modules = [
                {
                    moduleId: 'M1',
                    moduleName: `${industry}永續報告書編製基礎`,
                    description: '掌握永續報告書的核心架構與國際準則',
                    units: [
                        { unitId: 'U1-1', title: 'GRI 準則架構與核心原則', learningObjectives: ['理解 GRI 通用準則', '掌握報告品質原則'], difficulty: 'beginner', estimatedMinutes: 40, tags: ['GRI', '基礎'] },
                        { unitId: 'U1-2', title: 'SASB 產業準則與財務重大性', learningObjectives: ['認識 SASB 架構', '區分財務重大性'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['SASB', '財務'] },
                        { unitId: 'U1-3', title: 'TCFD 氣候相關財務揭露架構', learningObjectives: ['掌握 TCFD 四大支柱', '氣候風險評估'], difficulty: 'intermediate', estimatedMinutes: 45, tags: ['TCFD', '氣候'] },
                        { unitId: 'U1-4', title: 'IFRS S1/S2 國際永續揭露準則概覽', learningObjectives: ['了解 IFRS 永續準則', '接軌國際趨勢'], difficulty: 'advanced', estimatedMinutes: 40, tags: ['IFRS', '趨勢'] }
                    ]
                },
                {
                    moduleId: 'M2',
                    moduleName: '重大性議題鑑別與利害關係人議合',
                    description: '學習如何鑑別重大議題並與利害關係人溝通',
                    units: [
                        { unitId: 'U2-1', title: '利害關係人鑑別與溝通策略', learningObjectives: ['識別關鍵利害關係人', '設計溝通管道'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['利害關係人', '溝通'] },
                        { unitId: 'U2-2', title: '重大性議題分析流程 (Materiality Analysis)', learningObjectives: ['執行衝擊度分析', '繪製重大性矩陣'], difficulty: 'advanced', estimatedMinutes: 50, tags: ['重大性', '分析'] },
                        { unitId: 'U2-3', title: '雙重重大性 (Double Materiality) 概念與應用', learningObjectives: ['理解衝擊與財務重大性', '應用於議題鑑別'], difficulty: 'advanced', estimatedMinutes: 45, tags: ['進階', '雙重重大性'] },
                        { unitId: 'U2-4', title: '管理方針 (DMA) 撰寫技巧', learningObjectives: ['撰寫議題管理方針', '設定績效指標'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['撰寫', '管理'] }
                    ]
                },
                {
                    moduleId: 'M3',
                    moduleName: '環境 (E)、社會 (S)、治理 (G) 績效揭露',
                    description: '深入探討各面向的指標揭露與數據呈現',
                    units: [
                        { unitId: 'U3-1', title: '環境面 (E) 指標：能源、水資源與廢棄物', learningObjectives: ['收集環境數據', '計算環境績效'], difficulty: 'intermediate', estimatedMinutes: 45, tags: ['環境', '數據'] },
                        { unitId: 'U3-2', title: '社會面 (S) 指標：人權、勞工與職安', learningObjectives: ['揭露社會面績效', '管理供應鏈人權'], difficulty: 'intermediate', estimatedMinutes: 45, tags: ['社會', '人權'] },
                        { unitId: 'U3-3', title: '治理面 (G) 指標：董事會結構與商業道德', learningObjectives: ['揭露治理架構', '強化誠信經營'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['治理', '道德'] },
                        { unitId: 'U3-4', title: '數據視覺化與資訊圖表設計', learningObjectives: ['設計易讀圖表', '提升報告可讀性'], difficulty: 'beginner', estimatedMinutes: 30, tags: ['設計', '視覺化'] }
                    ]
                },
                {
                    moduleId: 'M4',
                    moduleName: '報告書確信與發布',
                    description: '完成報告書編製，進行第三方確信並發布',
                    units: [
                        { unitId: 'U4-1', title: '報告書編製流程與專案管理', learningObjectives: ['制定編製時程', '跨部門協作'], difficulty: 'intermediate', estimatedMinutes: 35, tags: ['管理', '流程'] },
                        { unitId: 'U4-2', title: '第三方確信 (Assurance) 標準：AA1000 與 ISAE 3000', learningObjectives: ['認識確信標準', '準備確信資料'], difficulty: 'advanced', estimatedMinutes: 45, tags: ['確信', '標準'] },
                        { unitId: 'U4-3', title: '確信缺失改善與意見書解讀', learningObjectives: ['回應確信意見', '持續改善報告品質'], difficulty: 'advanced', estimatedMinutes: 40, tags: ['改善', '意見書'] },
                        { unitId: 'U4-4', title: '報告書發布與傳播策略', learningObjectives: ['規劃發布管道', '提升報告影響力'], difficulty: 'beginner', estimatedMinutes: 30, tags: ['行銷', '傳播'] }
                    ]
                }
            ];
        } else {
            // General ESG Fallback (Enhanced)
            modules = [
                {
                    moduleId: 'M1',
                    moduleName: `${industry} ESG 永續發展概論`,
                    description: '建立對 ESG 的全面認識，了解全球永續趨勢',
                    units: [
                        { unitId: 'U1-1', title: 'ESG 定義與核心價值', learningObjectives: ['定義 ESG', '理解企業永續價值'], difficulty: 'beginner', estimatedMinutes: 30, tags: ['基礎', '概念'] },
                        { unitId: 'U1-2', title: '全球氣候變遷與淨零排放趨勢', learningObjectives: ['認識氣候風險', '了解淨零路徑'], difficulty: 'beginner', estimatedMinutes: 35, tags: ['趨勢', '氣候'] },
                        { unitId: 'U1-3', title: '國際永續倡議與標準 (SDGs, PRI)', learningObjectives: ['認識聯合國 SDGs', '了解責任投資'], difficulty: 'beginner', estimatedMinutes: 30, tags: ['標準', '倡議'] },
                        { unitId: 'U1-4', title: '企業 ESG 策略與競爭優勢', learningObjectives: ['制定 ESG 策略', '提升企業競爭力'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['策略', '競爭力'] }
                    ]
                },
                {
                    moduleId: 'M2',
                    moduleName: '環境永續 (Environmental) 管理',
                    description: '探討企業如何應對環境挑戰與氣候風險',
                    units: [
                        { unitId: 'U2-1', title: '溫室氣體盤查與管理基礎', learningObjectives: ['認識碳盤查', '了解減碳策略'], difficulty: 'intermediate', estimatedMinutes: 45, tags: ['環境', '碳管理'] },
                        { unitId: 'U2-2', title: '能源轉型與再生能源應用', learningObjectives: ['評估綠電應用', '提升能源效率'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['能源', '綠電'] },
                        { unitId: 'U2-3', title: '循環經濟與廢棄物管理', learningObjectives: ['設計循環模式', '減少廢棄物'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['循環經濟', '廢棄物'] },
                        { unitId: 'U2-4', title: '水資源風險評估與管理', learningObjectives: ['評估水風險', '提升用水效率'], difficulty: 'intermediate', estimatedMinutes: 35, tags: ['水資源', '風險'] }
                    ]
                },
                {
                    moduleId: 'M3',
                    moduleName: '社會責任 (Social) 與公司治理 (Governance)',
                    description: '強化企業社會影響力與治理效能',
                    units: [
                        { unitId: 'U3-1', title: 'DEI 多元共融與人才發展', learningObjectives: ['推動職場多元性', '培育永續人才'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['社會', 'DEI'] },
                        { unitId: 'U3-2', title: '供應鏈永續管理 (Supply Chain ESG)', learningObjectives: ['管理供應鏈風險', '推動綠色採購'], difficulty: 'advanced', estimatedMinutes: 45, tags: ['供應鏈', '管理'] },
                        { unitId: 'U3-3', title: '董事會職能與誠信經營', learningObjectives: ['強化董事會監督', '落實法遵'], difficulty: 'intermediate', estimatedMinutes: 40, tags: ['治理', '董事會'] },
                        { unitId: 'U3-4', title: '資訊安全與隱私保護', learningObjectives: ['建立資安防護', '保護客戶隱私'], difficulty: 'intermediate', estimatedMinutes: 35, tags: ['資安', '風險'] }
                    ]
                },
                {
                    moduleId: 'M4',
                    moduleName: '永續資訊揭露與報告',
                    description: '學習如何向利害關係人溝通 ESG 績效',
                    units: [
                        { unitId: 'U4-1', title: '永續報告書編製入門', learningObjectives: ['認識報告書架構', '了解 GRI 準則'], difficulty: 'beginner', estimatedMinutes: 40, tags: ['報告', '入門'] },
                        { unitId: 'U4-2', title: 'ESG 評級與指數解析 (DJSI, MSCI)', learningObjectives: ['認識 ESG 評級', '提升評級分數'], difficulty: 'advanced', estimatedMinutes: 45, tags: ['評級', '分析'] },
                        { unitId: 'U4-3', title: '綠色金融與永續投資', learningObjectives: ['了解綠色融資', '吸引永續資金'], difficulty: 'advanced', estimatedMinutes: 40, tags: ['金融', '投資'] },
                        { unitId: 'U4-4', title: 'ESG 溝通與品牌價值', learningObjectives: ['設計溝通策略', '提升品牌形象'], difficulty: 'intermediate', estimatedMinutes: 35, tags: ['溝通', '品牌'] }
                    ]
                }
            ];
        }

        return {
            id: `curriculum_${Date.now()} `,
            title: `${setup.industry} ${isCarbon ? '碳盤查實務' : isReport ? '永續報告書編製' : 'ESG 永續'} 專業課程`,
            description: `為 ${setup.role} 量身打造的 ${isCarbon ? '碳盤查' : isReport ? '永續報告' : 'ESG'} 專業課程，涵蓋 ${this.getFocusAreaTitles(setup.learningPreferences.focusAreas).join('、')} `,
            totalUnits: modules.reduce((acc, m) => acc + m.units.length, 0),
            estimatedHours: Math.ceil(modules.reduce((acc, m) => acc + m.units.length, 0) * 0.75), // Approx 45 mins per unit
            modules: modules
        };
    }

    /**
     * Convert focus area IDs to readable titles
     */
    private getFocusAreaTitles(focusAreaIds: string[]): string[] {
        const titleMap: Record<string, string> = {
            'm1': '碳管理',
            'm1-a': '碳盤查',
            'm1-b': '產品碳足跡',
            'm1-c': 'SBTi 減量目標',
            'm2': 'ESG 報告書',
            'm2-1': '重大議題鑑別',
            'm2-2': '環境管理',
            'm2-3': '社會責任',
            'm2-4': '公司治理',
            'm3': 'SASB + IFRS S1',
            'm4': 'TCFD + IFRS S2',
            'm4-a': 'TCFD 氣候揭露',
            'm4-b': 'IFRS S2 財務量化'
        };

        return focusAreaIds
            .map(id => titleMap[id] || id)
            .filter((title, index, self) => self.indexOf(title) === index)
            .slice(0, 3);
    }
}
