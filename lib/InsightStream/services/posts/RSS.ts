import { prisma } from "@/lib/prisma";
import Parser from "rss-parser";
import { normalizeMention } from "./normalize";
import { emitEvent } from "@/lib/events/emit";

const parser = new Parser();

export const fetchRSSMentions = async (
    keyword: string,
    projectId: string
) => {

    const feedUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(keyword)}`;

    // Fetch RSS with timeout
    let response: Response;

    try {
        response = await fetch(feedUrl, {
            signal: AbortSignal.timeout(15000),
            headers: {
                "User-Agent": "InsightStream/1.0"
            },
            cache: "no-store"
        });
    } catch (error) {
        console.error("RSS NETWORK ERROR:", error);
    
        if (error instanceof Error) {
            console.error("Cause:", error.cause);
        }
    
        throw error;
    }

    if (!response.ok) {
        throw new Error(`RSS HTTP Error: ${response.status}`);
    }

    const xml = await response.text();

    const feed = await parser.parseString(xml);

    const cursor = await prisma.sourceCursor.findUnique({
        where: {
            source_keyword_projectId: {
                source: "RSS",
                keyword,
                projectId
            }
        }
    });

    let collected = 0;

    for (const item of feed.items) {

        if (!item.pubDate) continue;

        // Store cursor dates in ISO format.
        const itemDate = new Date(item.pubDate);

        if (Number.isNaN(itemDate.getTime())) continue;

        if (cursor?.lastSeen) {
            const cursorDate = new Date(cursor.lastSeen);

            if (
                !Number.isNaN(cursorDate.getTime()) &&
                itemDate <= cursorDate
            ) {
                continue;
            }
        }

        const mentionData = normalizeMention(item, "rss");

        if (!mentionData?.content) continue;

        try {
            const mention = await prisma.mention.create({
                data: {
                    ...mentionData,
                    source: "RSS",
                    projectId
                }
            });

            collected++;

            await emitEvent("MENTION_CREATED", {
                mentionId: mention.id,
                projectId,
                source: 'RSS'
            });

        } catch (error: any) {

            if (error.code === "P2002") {
                continue;
            }

            throw error;
        }
    }

    const latestDate = feed.items
        .map(item => item.pubDate)
        .filter(Boolean)
        .map(date => new Date(date!))
        .filter(date => !Number.isNaN(date.getTime()))
        .sort((a, b) => b.getTime() - a.getTime())[0];

    if (latestDate) {
        await prisma.sourceCursor.upsert({
            where: {
                source_keyword_projectId: {
                    source: "RSS",
                    keyword,
                    projectId
                }
            },
            update: {
                lastSeen: latestDate.toISOString()
            },
            create: {
                source: "RSS",
                keyword,
                projectId,
                lastSeen: latestDate.toISOString()
            }
        });
    }

    return {
        success: true,
        collected
    };
};