import fs from 'fs';
// @ts-ignore
import pdf from 'pdf-parse';
import path from 'path';

const pdfPath = '/Users/jon/Desktop/Antigravity開發/NetZeroPath ESGxAgent/RAG_Knowledge_Base/1_Carbon_Management/Generation_Logic/113年2月5日公告溫室氣體排放係數.pdf';

async function extractPdf() {
    try {
        const dataBuffer = fs.readFileSync(pdfPath);
        const data = await pdf(dataBuffer);
        console.log(data.text.substring(0, 10000));
    } catch (error) {
        console.error('Error reading PDF:', error);
    }
}

extractPdf();
