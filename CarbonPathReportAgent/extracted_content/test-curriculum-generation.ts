
import { CurriculumArchitect } from './services/agents/CurriculumArchitect';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envLocalPath = path.resolve(__dirname, '.env.local');

if (fs.existsSync(envLocalPath)) {
    const envConfig = dotenv.parse(fs.readFileSync(envLocalPath));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
}

const apiKey = process.env.VITE_GOOGLE_API_KEY;
if (!apiKey) {
    console.error("❌ API Key not found");
    process.exit(1);
}

// Mock Setup Data for Carbon Inventory
const mockSetup = {
    industry: 'Manufacturing',
    sector: 'Electronics',
    companySize: 'Large',
    role: 'Sustainability Manager',
    knowledgeLevel: { esg: 3, carbon: 2, reporting: 1 },
    learningPreferences: {
        focusAreas: ['m1-a'], // Carbon Inventory
        learningGoals: ['Complete ISO 14064-1 Inventory'],
        learningDepth: 'general',
        customGoal: 'Prepare for third-party verification'
    },
    companyContext: {
        hasSustainabilityReport: false,
        currentChallenges: ['Data collection', 'Scope 3 calculation']
    },
    dynamicAnswers: {}
};

async function test() {
    console.log("🚀 Starting Curriculum Generation Test...");
    const architect = new CurriculumArchitect(apiKey);

    try {
        console.log("Testing AI Generation...");
        const curriculum = await architect.generateFullCurriculum(mockSetup);

        console.log("\n✅ Curriculum Generated!");
        console.log("Title:", curriculum.title);
        console.log("Modules:", curriculum.modules.length);

        curriculum.modules.forEach(m => {
            console.log(`- [${m.moduleId}] ${m.moduleName} (${m.units.length} units)`);
            m.units.forEach(u => console.log(`  * ${u.title}`));
        });

        // Validation
        if (curriculum.modules.length < 4) console.warn("⚠️ Warning: Module count < 4");
        if (curriculum.modules[0].moduleName.includes("ESG")) console.warn("⚠️ Warning: First module might be generic ESG");

    } catch (error) {
        console.error("❌ Test Failed:", error);
    }
}

test();
