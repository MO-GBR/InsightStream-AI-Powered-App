process.env.PDFJS_DISABLE_WORKER = "true";
import { PDFParse } from 'pdf-parse';

export const removeExtension = (filename: string) => {
    const dotIndex = filename.lastIndexOf('.');
    return filename.slice(0, dotIndex);
}

export function chunkText(text: string, chunkSize = 700, overlap = 150) {
    const chunks: string[] = [];
  
    let start = 0;
  
    while (start < text.length) {
        const end = start + chunkSize;
        const chunk = text.slice(start, end);
  
        chunks.push(chunk);
  
        start += chunkSize - overlap;
    }
  
    return chunks;
};

export const extractText = async (file: File) => {
    let parser: PDFParse | undefined;
    try {
        const buffer = new Uint8Array(await file.arrayBuffer());
        parser = new PDFParse({ data: buffer });
        const result = await parser.getText();
        return result.text.replace(/\r/g, "")
            .replace(/\n{3,}/g, "\n\n")
            .replace(/[ \t]{2,}/g, " ")
            .trim();
    } catch (error) {
        console.log('Extract error:', error);
    } finally {
        await parser?.destroy();
    }
};

export const fileType = (type: string) => {
    const documentTypes: string[] = ['application/pdf', 'text/plain', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if(!documentTypes.includes(type)) throw new Error('Invalid document type');
    if(type === 'application/pdf') return 'PDF';
    if(type === 'text/plain') return 'TXT';
    if(type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') return 'DOCX';
};