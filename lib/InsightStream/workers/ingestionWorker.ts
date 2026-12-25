import { prisma } from "@/lib/prisma";
import { emitEvent } from "@/lib/events/emit";

export const runIngestionWorker = async (userId: string) => {

    const projects = await prisma.project.findMany({
        where: { userId },
        select: {
            id: true,
            keyword: true
        }
    });

    if (!projects.length) {
        return {
            success: true,
            scheduled: 0
        };
    }

    const results = await Promise.allSettled(
        projects.map(async project => {
            await emitEvent("SCRAPE_REQUESTED", {
                projectId: project.id,
                keyword: project.keyword,
                userId
            });
        })
    );

    const scheduled = results.filter(
        result => result.status === "fulfilled"
    ).length

    return {
        success: scheduled === projects.length,
        scheduled,
        failed: projects.length - scheduled
    };
};