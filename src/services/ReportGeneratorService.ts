import { jsPDF } from 'jspdf';
import { CompanyProfile, SASBClassification } from '../types';

interface ReportData {
    profile: CompanyProfile;
    sasb: SASBClassification;
    moduleData?: any; // Placeholder for other module data
}

export class ReportGeneratorService {
    async generateMarkdown(data: ReportData): Promise<string> {
        const { profile, sasb } = data;

        return `# NetZeroPath 永續報告草稿

## 公司概況
- **公司名稱**: ${profile.basicInfo.name}
- **產業分類**: ${sasb.industry} (${sasb.sector})
- **員工人數**: ${profile.basicInfo.employeeCount}
- **營收範圍**: ${profile.basicInfo.revenueRange}

## 營運摘要
// @ts-ignore - Description property might be missing in strict type
${(profile.basicInfo as any).description || (profile.operationalInfo as any).description || '無描述'}

## SASB 揭露
(此處將整合更多模組資料...)
`;
    }

    async generatePDF(data: ReportData): Promise<Blob> {
        const doc = new jsPDF();

        // Add font if needed for Chinese support, but for now using default
        // Note: jsPDF default fonts don't support Chinese. 
        // In a real app we'd load a custom font (e.g. Noto Sans TC).
        // For this MVP we might need to stick to English or minimal text, 
        // OR warn the user about font support.

        doc.setFontSize(20);
        doc.text('NetZeroPath Report', 10, 20);

        doc.setFontSize(12);
        doc.text(`Company: ${data.profile.basicInfo.name}`, 10, 40);
        doc.text(`Industry: ${data.sasb.industry}`, 10, 50);

        return doc.output('blob');
    }
}

export const reportGenerator = new ReportGeneratorService();
