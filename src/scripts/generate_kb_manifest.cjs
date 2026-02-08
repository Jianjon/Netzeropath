
const fs = require('fs');
const path = require('path');

const KB_ROOT = path.join(__dirname, '../../public/knowledge_base');
const OUTPUT_FILE = path.join(__dirname, '../../public/kb_manifest.json');

// Definitions of categories based on folder structure
const CATEGORY_MAP = {
    'standards/SASB': { id: 'sasb', name: 'SASB Standards' },
    'standards/GRI': { id: 'gri', name: 'GRI Standards' },
    'standards/TCFD': { id: 'tcfd', name: 'TCFD Recommendations' },
    'standards/IFRS Sustainability Standards': { id: 'ifrs_s', name: 'IFRS Sustainability (S1/S2)' },
    'standards/IFRS Accounting Standards': { id: 'ifrs_a', name: 'IFRS Accounting (IAS)' },
    'regulations/Taiwan_ESG_Rating': { id: 'tw_esg', name: 'Taiwan ESG Rating' },
    'regulations/carbon_management': { id: 'carbon_mgmt', name: 'Carbon Management' },
    'regulations/IFRS_FSC': { id: 'ifrs_fsc', name: 'IFRS FSC Regulations' },
    'guidance/training_materials': { id: 'training', name: 'Training Materials' },
    'guidance/general_resources': { id: 'general', name: 'General Resources' }
    // Add others as needed
};

function scanDirectory(dir, relPath = '') {
    let results = [];
    const items = fs.readdirSync(dir);

    for (const item of items) {
        if (item === '.DS_Store') continue;

        const fullPath = path.join(dir, item);
        const itemRelPath = path.join(relPath, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            results = results.concat(scanDirectory(fullPath, itemRelPath));
        } else if (item.toLowerCase().endsWith('.pdf') || item.toLowerCase().endsWith('.txt')) {
            results.push({
                path: itemRelPath, // Relative to public/knowledge_base
                filename: item,
                fullPath: fullPath
            });
        }
    }
    return results;
}

console.log('Scanning Knowledge Base...');
const allFiles = scanDirectory(KB_ROOT);
console.log(`Found ${allFiles.length} files.`);

const manifest = {};

// Group files by category
for (const [folderKey, catDef] of Object.entries(CATEGORY_MAP)) {
    // Filter files that start with this folder path
    const catFiles = allFiles.filter(f => f.path.startsWith(folderKey));

    if (catFiles.length > 0) {
        manifest[catDef.id] = {
            name: catDef.name,
            path: folderKey,
            files: catFiles.map(f => f.filename) // Modify: assuming KnowledgeBaseManager handles path construction
            // Actually, better to store relative path if nested 
            // But UI currently assumes simple list: `path` + `file`
            // For nested dirs (like IFRS), simple `file` isn't enough if manager joins `path/file`
            // Let's adjust Strategy: UI constructs URL = /knowledge_base/{SourcePath}/{File}
            // If file is in sub-sub folder, {SourcePath} needs to handle it or {File} needs to be relative.
            // Let's make {File} be relative path from the {SourcePath}.
        };

        // Fix file paths to be relative to the Category Root
        manifest[catDef.id].files = catFiles.map(f => {
            // Remove the category folder prefix from the path
            // e.g. "standards/SASB/Consumer_Goods/file.pdf" -> "Consumer_Goods/file.pdf"
            // Wait, standard `path.relative`
            return path.relative(folderKey, f.path);
        });

        console.log(`Mapped ${catDef.id}: ${manifest[catDef.id].files.length} files.`);
    }
}

// Write to public/kb_manifest.json
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(manifest, null, 2));
console.log(`Manifest written to ${OUTPUT_FILE}`);
