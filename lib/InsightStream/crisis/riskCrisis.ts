
import { prisma } from "@/lib/prisma";

type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "INSUFFICIENT_DATA";

export const scanRisk = async (projectId: string) => {
    if (!projectId) return null;

    const now = new Date();

    const windowMs = 15 * 60 * 1000;

    const currentSince = new Date(now.getTime() - windowMs);
    const previousSince = new Date(now.getTime() - windowMs * 2);

    // Fetch analyzed mentions for both windows
    const analyses = await prisma.analysis.findMany({
        where: {
            mention: {
                projectId,
                createdAt: {
                    gte: previousSince,
                    lte: now,
                },
            },
        },
        include: {
            mention: {
                select: {
                    content: true,
                    createdAt: true,
                },
            },
        },
    });

    // Separate windows
    const current = analyses.filter(
        a => a.mention.createdAt >= currentSince
    );

    const previous = analyses.filter(
        a => a.mention.createdAt < currentSince
    );

    // Check data availability
    if (current.length < 5 || previous.length < 5) {
        return {
            risk: "INSUFFICIENT_DATA" as RiskLevel,
            message: "Not enough analyzed mentions to assess risk.",
            mentionsSpike: "N/A",
            topKeyword: "N/A",
            currentCount: current.length,
            previousCount: previous.length,
        };
    }

    // Calculate negative rates
    const getNegativeRate = (arr: typeof analyses) => {
        const negative = arr.filter(
            a => a.label === "Negative" || a.label === "Crisis"
        );

        return {
            rate: negative.length / arr.length,
            negativeMentions: negative,
        };
    };

    const currentData = getNegativeRate(current);
    const previousData = getNegativeRate(previous);

    const change = currentData.rate - previousData.rate;

    console.log('==', change)
    // Mention spike
    const spike = ((current.length - previous.length) / previous.length) * 100;

    const mentionsSpike = `${spike >= 0 ? "+" : ""}${spike.toFixed(0)}%`;

    // Risk classification
    let risk: RiskLevel = "LOW";

    if (change > 0.25 || spike > 200) {
        risk = "HIGH";
    } else if (change > 0.1 || spike > 100) {
        risk = "MEDIUM";
    }

    // Extract top keyword
    const keywordMap: Record<string, number> = {};

    for (const item of currentData.negativeMentions) {
        const words = item.mention.content
            .toLowerCase()
            .split(/\W+/)
            .filter(word => word.length > 4);

        for (const word of words) {
            keywordMap[word] = (keywordMap[word] || 0) + 1;
        }
    }

    const topKeyword = Object.entries(keywordMap)
        .sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

    // Generate message
    const percent = Math.abs(change * 100).toFixed(0);

    let message = "Stable sentiment.";

    if (risk === "MEDIUM") {
        message = `Negative sentiment increased by ${percent}%.`;
    }

    if (risk === "HIGH") {
        message = `Sharp increase in negative sentiment (${percent}%).`;
    }

    return {
        risk,
        message,
        mentionsSpike,
        topKeyword,
        currentCount: current.length,
        previousCount: previous.length,
        negativeRate: {
            current: `${(currentData.rate * 100).toFixed(1)}%`,
            previous: `${(previousData.rate * 100).toFixed(1)}%`,
        },
    };
};
