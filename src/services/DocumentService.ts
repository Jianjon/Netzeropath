import * as pdfjsLib from 'pdfjs-dist';

// Configure worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export const documentService = {
    /**
     * Extract text content from a PDF file
     */
    async extractTextFromPDF(file: File): Promise<string> {
        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            let fullText = '';

            // Iterate through all pages
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                const pageText = textContent.items
                    .map((item: any) => item.str)
                    .join(' ');
                fullText += `\n--- Page ${i} ---\n${pageText}`;
            }

            return fullText;
        } catch (error) {
            console.error('PDF Extraction Error:', error);
            throw new Error('Failed to extract text from PDF');
        }
    },

    /**
     * Fetch text content from a URL (Mock implementation for now due to CORS)
     * In a real backend, this would use a proxy or server-side scraper.
     */
    async fetchUrlContent(url: string): Promise<string> {
        // NOTE: Direct fetch often fails due to CORS. 
        // For this demo, we might only support a few friendly sites or return a mock if it fails.
        try {
            const response = await fetch(url);
            const text = await response.text();

            // Simple strip HTML tags
            const doc = new DOMParser().parseFromString(text, 'text/html');
            return doc.body.textContent || '';
        } catch (error) {
            console.warn('URL Fetch Error (likely CORS):', error);
            // Fallback provided by Agent thinking or manual copy-paste
            throw new Error('Could not fetch URL directly due to browser security policies. Please copy-paste the text or upload a PDF.');
        }
    }
};
