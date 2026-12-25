import { emitEvent } from "@/lib/events/emit";
import { prisma } from "../../prisma";
import { generateContent_Gemini } from "../services/AI";
import { generateResponse } from "./responseGenerate";

export const runSentimentPipeline = async (mentionId: string) => {
    const mention = await prisma.mention.findUnique({
        where: { id: mentionId },
        include: { project: true }
    });

    if (!mention) throw new Error("Mention not found");

    const prompt = `
        You are an expert Brand Reputation and Social Listening AI.
        Your task is to analyze an individual social media mention and classify its sentiment and potential crisis relevance.

        MENTION:
        ============= (MENTION START) =============
        ${mention.content}
        ============= (MENTION END) =============

        Classification Rules:

        1. Sentiment Label

        Choose exactly one:

        - Positive: Praise, satisfaction, recommendations, or positive experiences.
        - Negative: Complaints, dissatisfaction, criticism, or ordinary customer frustration.
        - Neutral: Questions, announcements, factual discussions, or mentions without clear positive or negative sentiment.
        - Crisis: A mention describing or credibly alleging a potentially serious brand-related incident.

        2. Crisis Detection

        Set isCrisis = true ONLY when the mention contains evidence or a credible allegation of a potentially serious incident, such as:

        - Data breaches, privacy violations, or security incidents.
        - Product safety issues, injuries, or health hazards.
        - Fraud, scams, or serious financial misconduct.
        - Major service outages affecting many customers.
        - Discrimination, harassment, or serious misconduct.
        - Legal investigations or significant regulatory violations.
        - Widespread operational failures.
        - Serious threats to customer safety or brand reputation.

        Set isCrisis = false for ordinary complaints, isolated bad experiences, general criticism, sarcasm, or negative opinions without evidence of a serious incident.

        Do not infer a crisis from negative sentiment alone.

        3. Sentiment Score

        Return an integer from 0 to 100:
        - 0-30: Strongly negative.
        - 31-45: Negative.
        - 46-55: Neutral.
        - 56-75: Positive.
        - 76-100: Strongly positive.

        4. Summary

        Write a factual summary of the mention in 20-40 words.
        Do not invent facts or treat unverified allegations as confirmed events.

        Output: Return ONLY valid JSON:

        {
            "sentimentScore": 0,
            "label": "Positive | Negative | Neutral | Crisis",
            "vibeColor": "#HEX",
            "summary": "Short factual summary",
            "isCrisis": false
        }

        Use appropriate colors:
        - Positive: Green
        - Negative: Red
        - Neutral: Gray
        - Crisis: Dark red

        Do not include Markdown, explanations, or additional properties.
    `;

    const raw = await generateContent_Gemini(prompt) || '';

    let data;
    
    try {
        data = JSON.parse(raw)
    } catch (error) {
        data = {
            sentimentScore: 50,
            label: "Neutral",
            vibeColor: "#9CA3AF",
            summary: mention.content.slice(0, 100),
            isCrisis: false
        };
    };

    const analysis = await prisma.analysis.create({
        data: {
            mentionId,
            sentimentScore: data.sentimentScore,
            label: data.label,
            vibeColor: data.vibeColor,
            summary: data.summary,
            isCrisis: data.isCrisis
        }
    });

    await emitEvent("MENTION_ANALYZED", {
        mentionId,
        analysisId: analysis.id,
        projectId: mention.projectId,
        sentiment: analysis.label,
        score: analysis.sentimentScore,
        isCrisis: analysis.isCrisis
    });

    if (
        analysis.label === 'Negative' ||
        analysis.label === 'Crisis'
    ) {
        await generateResponse(mention.id)
    };

    return analysis;
};