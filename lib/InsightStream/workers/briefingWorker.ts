import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createBriefing } from "../briefing/createBriefing";
import { emitEvent } from "@/lib/events/emit";

export const briefingWorker = async (userId: string) => {
    const projects = await prisma.project.findMany({
        where: { userId },
        select: { id: true }
    });

    if(projects.length === 0) {
        return {
            message: "No projects found",
            success: true,
            processed: 0,
            failed: 0
        };
    };

    const results = await Promise.allSettled(
        projects.map(async (project) => {
            await emitEvent("BRIEFING_REQUESTED", {
                projectId: project.id,
                userId,
                reason: "SCHEDULED"
            });
        })
    );

    const processed = results.filter(
        result => result.status === "fulfilled"
    ).length;

    const failed = results.length - processed;

    return {
        message: "Audio briefing worker completed",
        success: failed === 0,
        processed,
        failed
    };
};