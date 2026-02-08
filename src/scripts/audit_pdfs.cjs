
const fs = require('fs');
const path = require('path');

// Define paths
const sourceDir = '/Users/jon/Desktop/NetZeroPath/CarbonPathReportAgent';
const targetDir = '/Users/jon/Desktop/NetZeroPath/knowledge_base';

// Helper to get all files recursively
function getAllFiles(dirPath, arrayOfFiles) {
    arrayOfFiles = arrayOfFiles || [];

    if (!fs.existsSync(dirPath)) {
        return arrayOfFiles;
    }

    const files = fs.readdirSync(dirPath);

    files.forEach(function (file) {
        if (fs.statSync(dirPath + "/" + file).isDirectory()) {
            arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
        } else {
            if (file.toLowerCase().endsWith('.pdf')) {
                arrayOfFiles.push(file); // Store only filename for easy comparison
            }
        }
    });

    return arrayOfFiles;
}

// Get file lists
console.log('Scanning source directory:', sourceDir);
const sourceFiles = getAllFiles(sourceDir);
console.log(`Found ${sourceFiles.length} PDFs in CarbonPathReportAgent.`);

console.log('Scanning target directory:', targetDir);
const targetFiles = getAllFiles(targetDir);
console.log(`Found ${targetFiles.length} PDFs in knowledge_base.`);

// Find missing files
const missingFiles = sourceFiles.filter(file => !targetFiles.includes(file));

console.log('\n--- Missing Files (Present in CarbonPathReportAgent but NOT in knowledge_base) ---');
if (missingFiles.length === 0) {
    console.log('All files are already collected!');
} else {
    // Deduplicate
    const uniqueMissing = [...new Set(missingFiles)];
    console.log(`Found ${uniqueMissing.length} unique unmanaged files:\n`);
    uniqueMissing.forEach(f => console.log(`- ${f}`));
}
