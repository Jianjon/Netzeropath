import * as fs from 'fs';
import * as path from 'path';
// @ts-ignore
import pdf from 'pdf-parse';
import dotenv from 'dotenv';
import { createRAGService } from '../services/RAGService';
import { semanticChunker, TextChunk } from '../services/SemanticChunker';

import { AIConfig } from '../config/aiConfig';

// Load environment variables
const envPath = path.resolve(__dirname, '../../.env');
console.log(`Loading .env from: ${envPath}`);
dotenv.config({ path: envPath });

const apiKey = AIConfig.getApiKey();
console.log(`Loaded API Key: ${apiKey.substring(0, 10)}...`);

const RAG_SERVICE = createRAGService(apiKey);
const SOURCE_DIR = path.resolve(__dirname, '../../../RAG_Knowledge_Base/3_Climate_Risk_TCFD/Regulations');

// Rate Limiting Configuration
const DELAY_BETWEEN_DOCS_MS = 5000; // 5 seconds
const DELAY_BETWEEN_CHUNKS_MS = 1000; // 1 second

async function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function processPDF(filePath: string): Promise<string> {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
}

function extractMetadata(filename: string) {
    // Try to identify industry from filename
    let industry = 'General';
    let type = 'Regulation';

    if (filename.includes('半導體')) industry = 'Semiconductor';
    else if (filename.includes('銀行')) industry = 'Banking';
    else if (filename.includes('鋼鐵')) industry = 'Steel';
    else if (filename.includes('服飾')) industry = 'Apparel';
    else if (filename.includes('機械')) industry = 'Machinery';
    else if (filename.includes('建築')) industry = 'Construction';
    else if (filename.includes('醫療')) industry = 'Healthcare';
    else if (filename.includes('石油')) industry = 'OilGas';
    else if (filename.includes('電子')) industry = 'Electronics';
    else if (filename.includes('食品')) industry = 'Food';
    else if (filename.includes('化學')) industry = 'Chemical';

    if (filename.includes('範例') || filename.includes('揭露')) type = 'Example';
    if (filename.includes('指引')) type = 'Guide';
    if (filename.includes('Report')) type = 'Report';

    return {
        industry,
        type,
        source: 'IFRS_S2_Regulations',
        filename
    };
}

async function ingestDocuments() {
    console.log('🚀 Starting IFRS S2 RAG Ingestion...');
    console.log(`📂 Source Directory: ${SOURCE_DIR}`);

    if (!fs.existsSync(SOURCE_DIR)) {
        console.error(`❌ Directory not found: ${SOURCE_DIR}`);
        return;
    }

    const files = fs.readdirSync(SOURCE_DIR).filter(f => f.toLowerCase().endsWith('.pdf'));
    console.log(`Found ${files.length} PDF files.`);

    for (const [index, file] of files.entries()) {
        const filePath = path.join(SOURCE_DIR, file);
        // Create a safe ID
        const documentId = `ifrs_s2_${file.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}`;

        console.log(`\n[${index + 1}/${files.length}] Processing: ${file}`);
        console.log(`   ID: ${documentId}`);

        try {
            // 1. Extract Text
            console.log('   📄 Extracting text...');
            const text = await processPDF(filePath);

            if (!text || text.length < 100) {
                console.warn('   ⚠️  Text extraction failed or too short. Skipping.');
                continue;
            }

            // 2. Chunking
            console.log('   ✂️  Chunking...');
            const metadata = extractMetadata(file);
            const chunks = semanticChunker.chunk(text, {
                maxChunkSize: 1000,
                minChunkSize: 100
            });

            // Add file-level metadata to chunks
            const enrichedChunks: TextChunk[] = chunks.map(c => ({
                ...c,
                metadata: {
                    ...c.metadata,
                    ...metadata
                }
            }));

            console.log(`   🧩 Generated ${enrichedChunks.length} chunks.`);

            // 3. Indexing
            console.log('   💾 Indexing to Firestore...');
            await RAG_SERVICE.indexContent(documentId, file, enrichedChunks);

            console.log('   ✅ Done.');

            // Rate Limit Delay
            await sleep(DELAY_BETWEEN_DOCS_MS);

        } catch (error) {
            console.error(`   ❌ Failed to process ${file}:`, error);
        }
    }

    console.log('\n🎉 Ingestion Complete!');
}

ingestDocuments().catch(console.error);
