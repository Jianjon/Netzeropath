// @ts-ignore - pdf-parse is a CommonJS module
const pdfParse = require('pdf-parse');

export interface PDFContent {
    text: string;
    numPages: number;
    metadata?: {
        title?: string;
        author?: string;
        subject?: string;
    };
}

export class PDFProcessor {
    /**
     * Extract text content from PDF buffer
     */
    async extractText(buffer: Buffer): Promise<PDFContent> {
        try {
            const data = await pdfParse(buffer);

            return {
                text: data.text,
                numPages: data.numpages,
                metadata: {
                    title: data.info?.Title,
                    author: data.info?.Author,
                    subject: data.info?.Subject
                }
            };
        } catch (error) {
            console.error('[PDFProcessor] Failed to extract text:', error);
            throw new Error('PDF 文字提取失敗');
        }
    }

    /**
     * Clean and normalize extracted text
     */
    cleanText(text: string): string {
        return text
            // Remove excessive whitespace
            .replace(/\s+/g, ' ')
            // Remove page numbers (common patterns)
            .replace(/第\s*\d+\s*頁/g, '')
            .replace(/Page\s+\d+/gi, '')
            // Normalize line breaks
            .replace(/\r\n/g, '\n')
            .replace(/\r/g, '\n')
            // Remove multiple consecutive line breaks
            .replace(/\n{3,}/g, '\n\n')
            .trim();
    }
}

export const pdfProcessor = new PDFProcessor();
