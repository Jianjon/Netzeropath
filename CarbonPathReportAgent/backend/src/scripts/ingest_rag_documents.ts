import * as fs from 'fs';
import * as path from 'path';
import pdf from 'pdf-parse';
import dotenv from 'dotenv';
import { createRAGService } from '../services/RAGService';
import { semanticChunker, TextChunk } from '../services/SemanticChunker';

// Load environment variables
const envPath = path.resolve(__dirname, '../../.env');
console.log(`Loading .env from: ${envPath}`);
dotenv.config({ path: envPath });

const apiKey = process.env.GOOGLE_API_KEY || '';
console.log(`Loaded API Key: ${apiKey.substring(0, 10)}...`);

const RAG_SERVICE = createRAGService(apiKey);
const SOURCE_DIR = path.resolve(__dirname, '../../../RAG_Knowledge_Base/2_ESG_Reporting/Regulations/SASB 77個產業別');

// Rate Limiting Configuration
const DELAY_BETWEEN_DOCS_MS = 10000; // 10 seconds (Slowed down per user request)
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
    // Example filename: SASB+CG-AM-電器製造.pdf
    // Extract Sector Code (CG-AM) and Industry Name (電器製造)
    const match = filename.match(/SASB[+_]([A-Z]{2}-[A-Z]{2})[+_](.+)\.pdf/);
    if (match) {
        return {
            sectorCode: match[1],
            industryName: match[2],
            standard: 'SASB'
        };
    }
    return {
        standard: 'SASB',
        industryName: filename.replace('.pdf', '')
    };
}

async function ingestDocuments() {
    console.log('🚀 Starting SASB RAG Ingestion...');
    console.log(`📂 Source Directory: ${SOURCE_DIR}`);

    if (!fs.existsSync(SOURCE_DIR)) {
        console.error(`❌ Directory not found: ${SOURCE_DIR}`);
        return;
    }

    const files = fs.readdirSync(SOURCE_DIR).filter(f => f.toLowerCase().endsWith('.pdf'));
    console.log(`Found ${files.length} PDF files.`);

    for (const [index, file] of files.entries()) {
        const filePath = path.join(SOURCE_DIR, file);
        const documentId = `sasb_${file.replace(/\s+/g, '_').replace('.pdf', '')}`;

        console.log(`\n[${index + 1}/${files.length}] Processing: ${file}`);

        try {
            // 1. Check if already exists (Optional optimization, skipping for now to ensure update)
            // const existing = await RAG_SERVICE.retrieveDocument(documentId);
            // if (existing) { console.log('   ⏭️  Skipping (Already Indexed)'); continue; }

            // 2. Extract Text
            console.log('   📄 Extracting text...');
            const text = await processPDF(filePath);

            // 3. Chunking
            console.log('   ✂️  Chunking...');
            const metadata = extractMetadata(file);
            const chunks = semanticChunker.chunk(text, {
                maxChunkSize: 800, // Smaller chunks for better retrieval
                minChunkSize: 100
            });

            // Add file-level metadata to chunks
            const enrichedChunks: TextChunk[] = chunks.map(c => ({
                ...c,
                metadata: {
                    ...c.metadata,
                    ...metadata,
                    sourceFile: file,
                    type: 'regulation'
                }
            }));

            console.log(`   🧩 Generated ${enrichedChunks.length} chunks.`);

            // 4. Indexing (with Rate Limiting)
            console.log('   💾 Indexing to Firestore...');

            // We'll use indexContent which handles deletion of old chunks
            // But we need to be careful about rate limits inside RAGService too.
            // Since RAGService.indexDocument processes in batch, we might hit limits if batch is too large.
            // Let's modify RAGService or handle it here. 
            // RAGService.indexDocument does NOT have delays. 
            // We will manually index chunks here to control rate.

            // NOTE: RAGService.indexContent calls indexDocument which does batch set.
            // The embedding generation is the bottleneck.
            // RAGService.generateEmbedding is called sequentially in a loop in indexDocument.
            // We should probably add a delay in RAGService or just accept it might be slow.
            // Given the user is okay with "slowly", let's rely on RAGService but add a pause between docs.

            await RAG_SERVICE.indexContent(documentId, file, enrichedChunks);

            console.log('   ✅ Done.');

            // Rate Limit Delay between Documents
            await sleep(DELAY_BETWEEN_DOCS_MS);

        } catch (error) {
            console.error(`   ❌ Failed to process ${file}:`, error);
        }
    }

    console.log('\n🎉 Ingestion Complete!');
}

ingestDocuments().catch(console.error);
