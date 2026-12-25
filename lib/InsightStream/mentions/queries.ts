import { prisma } from "@/lib/prisma";

type MentionFilter = "ALL" | "POSITIVE" | "NEGATIVE" | "NEUTRAL" | "CRISIS";

interface GetMentionsParams {
    projectId: string;
    filter: MentionFilter;
    page: number;
    limit: number;
}

export async function getMentions({
    projectId,
    filter,
    page,
    limit,
}: GetMentionsParams) {
    // 1. Build the filter
    const where = {
        projectId,

        ...(filter === "POSITIVE" && {
            analysis: {
                is: { label: "Positive" },
            },
        }),

        ...(filter === "NEGATIVE" && {
            analysis: {
                is: { label: "Negative" },
            },
        }),

        ...(filter === "NEUTRAL" && {
            analysis: {
                is: { label: "Neutral" },
            },
        }),

        ...(filter === "CRISIS" && {
            analysis: {
                is: { isCrisis: true },
            },
        }),
    };

    // 2. Count matching mentions
    const totalMentions = await prisma.mention.count({
        where,
    });

    // 3. Calculate pagination
    const totalPages = Math.ceil(totalMentions / limit);

    const currentPage = Math.min(
        Math.max(1, page),
        Math.max(1, totalPages)
    );

    const skip = (currentPage - 1) * limit;

    // 4. Fetch mentions
    const mentions = await prisma.mention.findMany({
        where,

        include: {
            analysis: true,
        },

        orderBy: {
            createdAt: "desc",
        },

        skip,
        take: limit,
    });

    // 5. Return results
    return {
        mentions,
        pagination: {
            currentPage,
            totalPages,
            totalMentions,
            limit,
            hasNextPage: currentPage < totalPages,
            hasPreviousPage: currentPage > 1,
        },
    };
}