import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const KB_ROOT = path.join(__dirname, '../public/knowledge_base');
const OUTPUT_FILE = path.join(__dirname, '../public/kb_manifest.json');

// Configuration for section mapping
const SECTION_CONFIG = {
    'standards/TNFD': { id: 'tnfd', name: 'TNFD Nature & Biodiversity' },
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
};

function scanDirectory(dir) {
    let results = [];
    const list = fs.readdirSync(dir);

    list.forEach(function (file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(scanDirectory(file));
        } else {
            // Filter for relevant file types
            if (['.pdf', '.txt', '.docx', '.md'].includes(path.extname(file).toLowerCase())) {
                results.push(file);
            }
        }
    });
    return results;
}

function generateManifest() {
    console.log('🔍 Scanning knowledge base...');

    if (!fs.existsSync(KB_ROOT)) {
        console.error(`❌ Directory not found: ${KB_ROOT}`);
        process.exit(1);
    }

    const manifest = {};
    const allFiles = scanDirectory(KB_ROOT);

    // Initialize manifest sections
    Object.values(SECTION_CONFIG).forEach(config => {
        manifest[config.id] = {
            name: config.name,
            path: Object.keys(SECTION_CONFIG).find(key => SECTION_CONFIG[key].id === config.id),
            files: []
        };
    });

    let count = 0;

    allFiles.forEach(absolutePath => {
        // Get relative path from KB_ROOT
        const relativePath = path.relative(KB_ROOT, absolutePath);
        const pathParts = relativePath.split(path.sep);

        // Ensure we are inside one of the configured sections
        // We match the start of the relative path with the config keys
        let matchedSectionKey = null;

        for (const sectionKey of Object.keys(SECTION_CONFIG)) {
            // Normalize separators for comparison
            const normalizedSectionKey = sectionKey.split('/').join(path.sep);

            if (relativePath.startsWith(normalizedSectionKey)) {
                matchedSectionKey = sectionKey;
                break;
            }
        }

        if (matchedSectionKey) {
            const config = SECTION_CONFIG[matchedSectionKey];
            const fileName = path.basename(absolutePath);

            // Avoid duplicates
            if (!manifest[config.id].files.includes(fileName)) {
                manifest[config.id].files.push(fileName);
                count++;
            }
        }
    });

    console.log(`✅ Found ${count} files across ${Object.keys(manifest).length} sections.`);

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(manifest, null, 2));
    console.log(`💾 Manifest saved to: ${OUTPUT_FILE}`);
}

generateManifest();
