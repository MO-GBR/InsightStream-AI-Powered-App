import { prisma } from "@/lib/prisma";
import { extractText, chunkText, fileType, removeExtension } from "./text_utils";
import { generateContent_Gemini, geminiEmbedChunks } from "../services/AI";
import { promptBuilder } from "./prompt";
import { saveMemory } from "./chatMemory";

export const ingestDocument = async (file: File, projectId: string) => {
    const documentTypes: string[] = ['application/pdf', 'text/plain', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if(!documentTypes.includes(file.type)) throw new Error('Invalid document type');

    const text = await extractText(file) || '';
    const chunks = chunkText(text);
    
    const document = await prisma.document.create({
        data: {
            fileName: removeExtension(file.name),
            projectId,
            type: fileType(file.type) as string
        }
    });
    
    const embeddings = await geminiEmbedChunks(chunks) || [];

    await prisma.$transaction(
        async (tx) => {
            for (let index = 0; index < chunks.length; index++) {
                const embedding = embeddings[index]?.values;

                if (!embedding) throw new Error(`Missing embedding for chunk index ${index}`);

                const id = crypto.randomUUID();
                const embeddingLiteral = `[${embedding.join(',')}]`;

                await tx.$executeRaw`
                    INSERT INTO "Chunk" ("id", "content", "docId", "embedding")
                    VALUES (
                        ${id},
                        ${chunks[index]},
                        ${document.id},
                        ${embeddingLiteral}::vector
                    )
                `;
            }
        }
    );

    return document.id;
};

export const askRAG = async (projectId: string, query: string) => {
    try {
        const prompt = await promptBuilder(projectId, query);
        const response = await generateContent_Gemini(prompt) as string;
        
        await saveMemory(projectId, query, response);
        return response;
    } catch (error) {
        console.error("Error in askRAG:", error);
    }
};
