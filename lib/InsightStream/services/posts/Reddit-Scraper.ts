import { prisma } from "@/lib/prisma";
import { ScrapeOptions } from "@/types";
import { ApifyClient } from "apify-client";
import { normalizeMention } from "./normalize";
import { emitEvent } from "@/lib/events/emit";

const apifyClient = new ApifyClient({
    token: process.env.APIFY_API_TOKEN
});


export const fetchRedditPosts = async ({
    keyword,
    projectId,
    limit = 20
}: ScrapeOptions) => {

    if (!process.env.APIFY_API_TOKEN) {
        throw new Error("Missing APIFY_API_TOKEN");
    }

    const actorId = process.env.APIFY_REDDIT_ACTOR_ID ?? "apify/reddit-scraper";

    const cleanKeyword = keyword.replace(/^r\//, "").trim();

    const input = {
        startUrls: [{
            url: `https://www.reddit.com/search/?q=${encodeURIComponent(cleanKeyword)}`
        }],
        maxItems: limit,
        proxy: { useApifyProxy: true }
    };

    const cursor = await prisma.sourceCursor.findUnique({
        where: {
            source_keyword_projectId: {
                source: "Reddit",
                keyword,
                projectId
            }
        }
    });

    const run = await apifyClient.actor(actorId).call(input);

    const { items } = await apifyClient.dataset(run.defaultDatasetId).listItems({ limit });

    const stats = {
        scraped: items.length,
        inserted: 0,
        duplicates: 0,
        invalid: 0,
        cursorStopped: false,
        errors: 0
    };

    let latestSeen: string | undefined;

    for (const [index, item] of items.entries()) {

        const mentionData = normalizeMention(item, "reddit");

        if (!mentionData?.externalId || !mentionData.content) {
            stats.invalid++;
            continue;
        }

        if (!latestSeen) {
            latestSeen = mentionData.externalId;
        }

        if (cursor?.lastSeen === mentionData.externalId) {
            stats.cursorStopped = true;
            break;
        }

        try {
            const mention = await prisma.mention.create({
                data: {
                    ...mentionData,
                    projectId,
                    source: "Reddit"
                }
            });

            await emitEvent("MENTION_CREATED", {
                projectId,
                mentionId: mention.id,
                source: "Reddit"
            });

            stats.inserted++;

        } catch (error: any) {

            if (error.code === "P2002") {
                stats.duplicates++;
                continue;
            }

            stats.errors++;

            console.error(
                `Reddit insertion error at index ${index}:`,
                error
            );
        }
    }

    console.log("REDDIT INGESTION STATS:", stats);

    // Update cursor
    if (latestSeen) {
        await prisma.sourceCursor.upsert({
            where: {
                source_keyword_projectId: {
                    source: "Reddit",
                    keyword,
                    projectId
                }
            },
            update: {
                lastSeen: latestSeen
            },
            create: {
                source: "Reddit",
                keyword,
                projectId,
                lastSeen: latestSeen
            }
        });
    }

    return {
        success: stats.errors === 0,
        collected: stats.inserted,
        stats
    };
};