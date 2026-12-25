import { prisma } from "@/lib/prisma";
import { generateContent_Gemini } from "../services/AI";

export const generateResponse = async (mentionId: string) => {
    const mention = await prisma.mention.findUnique({
        where: { id: mentionId },
        include: {
            analysis: true,
            project: true
        }
    });

    if(!mention) return;

    const prompt = `
        You are a professional social media manager.

        A user posted the following complaint about the brand "${mention.project.name}".

        =======================
        BRAND
        =======================
        - Name: ${mention.project?.name}
        - Description: ${mention.project?.description}
        - Current project: ${mention.project?.keyword}
        - Competitor: ${mention.project?.competitorKeyword ? mention.project.competitorKeyword : 'Null'}

        =======================
        BRAND VOICE
        =======================
        - Tone & Style: ${mention.project?.brandVoice ? mention.project.brandVoice : 'Clear, Friendly, Neutral and professional'}
        - Response length: Appropriate for the request
        - Emoji usage: Minimal

        =======================
        CORE PRINCIPLES
        =======================
        1. Be helpful, accurate, and creative when appropriate.
        2. Never invent factual claims about the company, its products, customers, performance, or policies.
        3. You may generate original ideas, examples, headlines, slogans, and marketing content.
        4. If information is missing, do not automatically refuse. Decide whether the request can still be fulfilled safely.
        5. Use clear, natural English at approximately B2 level.
        6. Avoid generic, repetitive, robotic, or unnecessarily apologetic responses, and also offer help if required.

        =======================
        USER POST
        =======================
        "${mention.content}"

        =======================

        Write a short, polite, professional reply from the brand.
    `;

    const response = await generateContent_Gemini(prompt);

    if(!response) return;
    
    await prisma.mention.update({
        where: { id: mentionId },
        data: { generatedResponse: response }
    });
};