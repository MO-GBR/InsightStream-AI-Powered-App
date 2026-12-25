import { prisma } from "@/lib/prisma";
import { detectCrisis } from "../crisis/crisisEngine";
import { emitEvent } from "@/lib/events/emit";

export const crisesDetectionWorker = async (
    userId: string
) => {
    const projects = await prisma.project.findMany({
        where: { userId },
        select: { id: true }
    });

    const results = await Promise.allSettled(
        projects.map(project =>
            emitEvent("CRISIS_SCAN_REQUESTED", {
                projectId: project.id,
                userId,
                reason: "NEW_MENTION"
            })
        )
    );

    const scheduled = results.filter(
        result => result.status === "fulfilled"
    ).length;

    return {
        success: scheduled === projects.length,
        scheduled,
        failed: projects.length - scheduled
    };
};