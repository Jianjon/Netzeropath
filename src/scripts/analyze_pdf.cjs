const fs = require('fs');
const pdf = require('pdf-parse');
const path = require('path');

async function analyzePdf(filePath) {
    const dataBuffer = fs.readFileSync(filePath);
    try {
        let title = path.basename(filePath);
        console.log(`\n==================================================`);
        console.log(`ANALYZING: ${title}`);
        console.log(`==================================================`);

        // Check if pdf is function or object
        let data;
        if (typeof pdf === 'function') {
            data = await pdf(dataBuffer);
        } else if (pdf.default && typeof pdf.default === 'function') {
            data = await pdf.default(dataBuffer);
        } else {
            console.error('CRITICAL: pdf-parse lib is not exporting a function', pdf);
            return;
        }

        console.log(`Total Pages: ${data.numpages}`);
        // console.log(`Info:`, data.info); // Too verbose sometimes

        const rawText = data.text;

        // 1. Extract Table of Contents (Heuristic: Look for "Content" or "Index" in first 5 pages)
        const earlyText = rawText.substring(0, 10000); // Approx 3-5 pages
        const tocMatch = earlyText.match(/(?:Table of Contents|Contents|目錄|Index)([\s\S]{100,1500})/i);

        if (tocMatch) {
            console.log(`\n[DETECTED TABLE OF CONTENTS]`);
            console.log(tocMatch[1].substring(0, 500) + '...');
        } else {
            console.log(`\n[NO EXPLICIT TOC DETECTED]`);
        }

        // 2. Detect Key Sections (SASB, TCFD, IFRS)
        const keywords = ['TCFD', 'SASB', 'IFRS', 'Materiality', 'Risk Management', 'Governance', 'Strategy'];
        console.log(`\n[KEYWORD PRESENCE]`);
        keywords.forEach(kw => {
            const count = (rawText.match(new RegExp(kw, 'gi')) || []).length;
            console.log(`- ${kw}: ${count} occurrences`);
        });

        // 3. Extract First Page/Intro for Tone
        console.log(`\n[INTRODUCTION / OPENING TEXT]`);
        console.log(earlyText.substring(0, 1000).replace(/\n\s*\n/g, '\n'));

    } catch (e) {
        console.error(`Error parsing ${filePath}:`, e);
    }
}

const filePaths = [
    '/Users/jon/Desktop/NetZeroPath/Temp/ASUS_TCFD_2024_EN.pdf',
    '/Users/jon/Desktop/NetZeroPath/Temp/2025年東和鋼鐵永續與氣候相關財務揭露（IFRS S1 & S2）報告書(1).pdf'
];

(async () => {
    for (const fp of filePaths) {
        if (fs.existsSync(fp)) {
            await analyzePdf(fp);
        } else {
            console.log(`File not found: ${fp}`);
        }
    }
})();
