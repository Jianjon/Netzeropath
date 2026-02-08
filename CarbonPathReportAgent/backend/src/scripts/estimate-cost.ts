import * as fs from 'fs';
import * as path from 'path';
// @ts-ignore
const pdfParse = require('pdf-parse');

async function estimateCost() {
    const filePath = path.join(process.cwd(), '../RAG_Knowledge_Base/3_Climate_Risk_TCFD/Regulations/FINAL-2017-TCFD-Report.pdf');

    console.log(`Analyzing file: ${filePath}`);

    try {
        const buffer = fs.readFileSync(filePath);
        const data = await pdfParse(buffer);
        const text = data.text;

        // Clean text (basic)
        const cleanedText = text.replace(/\s+/g, ' ').trim();

        const charCount = cleanedText.length;
        const tokenCount = Math.ceil(charCount / 4); // Rough estimate

        // Pricing: $0.000025 per 1000 characters (Vertex AI Text Embedding)
        const costPer1kChars = 0.000025;
        const estimatedCost = (charCount / 1000) * costPer1kChars;

        console.log('\n--- Cost Estimation ---');
        console.log(`File: FINAL - 2017 - TCFD - Report.pdf`);
        console.log(`Pages: ${data.numpages} `);
        console.log(`Characters: ${charCount.toLocaleString()} `);
        console.log(`Estimated Tokens: ~${tokenCount.toLocaleString()} `);
        console.log(`Estimated Cost(Embedding): $${estimatedCost.toFixed(6)} USD`);
        console.log('-----------------------\n');

    } catch (error) {
        console.error('Error analyzing file:', error);
    }
}

estimateCost();
