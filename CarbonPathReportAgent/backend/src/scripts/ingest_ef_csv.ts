import * as fs from 'fs';
import * as path from 'path';
import * as readline from 'readline';
import dotenv from 'dotenv';
import { createRAGService } from '../services/RAGService';
import { TextChunk } from '../services/SemanticChunker';
import { AIConfig } from '../config/aiConfig';

// Load environment variables
const envPath = path.resolve(__dirname, '../../.env');
dotenv.config({ path: envPath });

const apiKey = AIConfig.getApiKey();
const RAG_SERVICE = createRAGService(apiKey);

const CSV_PATH = path.resolve(__dirname, '../../../RAG_Knowledge_Base/1_Carbon_Management/Generation_Logic/碳足跡排放係數.csv');

interface EmissionFactorRow {
    name: string;
    coe: string;
    unit: string;
    department: string;
    year: string;
}

function detectIndustry(name: string, department: string): string {
    const text = (name + department).toLowerCase();
    if (text.includes('食品') || text.includes('糖') || text.includes('酒') || text.includes('肉') || text.includes('茶') || text.includes('統一') || text.includes('味全') || text.includes('餐飲')) return 'Food & Beverage';
    if (text.includes('電子') || text.includes('晶圓') || text.includes('半導體') || text.includes('宏碁') || text.includes('光電') || text.includes('電腦')) return 'Technology';
    if (text.includes('鋼鐵') || text.includes('水泥') || text.includes('金屬') || text.includes('化學') || text.includes('樹脂') || text.includes('塑膠')) return 'Manufacturing';
    if (text.includes('客運') || text.includes('貨運') || text.includes('高鐵') || text.includes('航空') || text.includes('運輸')) return 'Transportation';
    if (text.includes('飯店') || text.includes('旅館') || text.includes('服務') || text.includes('銀行')) return 'Service';
    if (text.includes('農業') || text.includes('養殖')) return 'Agriculture';
    return 'General';
}

async function ingestCSV() {
    console.log('🚀 Starting CSV Emission Factor Ingestion...');

    if (!fs.existsSync(CSV_PATH)) {
        console.error(`❌ File not found: ${CSV_PATH}`);
        return;
    }

    const fileStream = fs.createReadStream(CSV_PATH);
    const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    const chunks: TextChunk[] = [];
    let index = 0;
    let isHeader = true;

    rl.on('line', (line) => {
        if (isHeader) {
            isHeader = false;
            return;
        }

        const matches = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
        if (!matches || matches.length < 5) return;

        const clean = (s: string) => s ? s.replace(/^"|"$/g, '').trim() : '';

        const row: EmissionFactorRow = {
            name: clean(matches[0]),
            coe: clean(matches[1]),
            unit: clean(matches[2]),
            department: clean(matches[3]),
            year: clean(matches[4])
        };

        const industry = detectIndustry(row.name, row.department);

        const text = `Product: ${row.name}\nEmission Factor: ${row.coe} kgCO2e / ${row.unit}\nSource: ${row.department} (${row.year})\nIndustry: ${industry}\nCategory: Scope 3 / Product Carbon Footprint`;

        chunks.push({
            text,
            index: index++,
            metadata: {
                chunkType: 'paragraph',
                source: 'CFP_P_02',
                type: 'EmissionFactor',
                industry,
                name: row.name,
                unit: row.unit
            }
        });
    });

    await new Promise<void>((resolve) => {
        rl.on('close', () => {
            resolve();
        });
    });

    console.log(`🧩 Parsed ${chunks.length} factors.`);
    console.log('💾 Indexing to Firestore...');

    const documentId = 'ef_csv_cfp_p_02';
    await RAG_SERVICE.indexContent(documentId, '碳足跡排放係數.csv', chunks);

    console.log('🎉 CSV Ingestion Complete!');
}

ingestCSV().catch(console.error);
