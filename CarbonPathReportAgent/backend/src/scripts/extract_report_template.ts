import * as fs from 'fs';
import * as path from 'path';
// @ts-ignore
import pdf from 'pdf-parse';

const FILES_TO_INSPECT = [
    '製造業碳管理作業手冊.pdf',
    '溫室氣體盤查程序.pdf',
    '溫室氣體範疇3：揭露指引與參考範例-F.pdf'
];

const SOURCE_DIR = path.resolve(__dirname, '../../../RAG_Knowledge_Base/1_Carbon_Management/Regulations');

async function processPDF(filePath: string): Promise<string> {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
}

async function inspect() {
    console.log('🔍 Inspecting PDFs for Report Templates...');

    for (const file of FILES_TO_INSPECT) {
        const filePath = path.join(SOURCE_DIR, file);
        if (!fs.existsSync(filePath)) {
            console.log(`❌ File not found: ${file}`);
            continue;
        }

        console.log(`\n📄 Reading: ${file}`);
        const text = await processPDF(filePath);

        // Search for keywords
        const keywords = ['報告書大綱', '報告書內容', '目錄', '範本', '附件', 'Chapter', '章節'];

        console.log('--- Matches ---');
        let found = false;

        // Simple context extraction around keywords
        for (const keyword of keywords) {
            const index = text.indexOf(keyword);
            if (index !== -1) {
                found = true;
                console.log(`\nFound keyword: [${keyword}]`);
                // Print surrounding text (e.g., 500 chars)
                console.log(text.substring(Math.max(0, index - 100), Math.min(text.length, index + 1000)).replace(/\n/g, ' '));
            }
        }

        if (!found) {
            console.log('No specific report template keywords found.');
        }
    }
}

inspect().catch(console.error);
