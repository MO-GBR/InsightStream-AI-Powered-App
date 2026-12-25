import { prisma } from "@/lib/prisma";
import { detectCrisis } from "./crisisEngine";

export const processCrisisDetection = async (
    projectId: string
) => {
    const data = await detectCrisis(projectId);

    console.log('CRISIS:' ,data);

    if (!data) return null;

    const activeKey = `negative-sentiment:${projectId}`;

    const existing = await prisma.crisis.findFirst({
        where: {
            projectId,
            activeKey,
            status: {
                in: ["ACKNOWLEDGED", "ACTIVE"]
            }
        }
    });

    if (existing) {
        return prisma.crisis.update({
            where: { id: existing.id },
            data: {
                severity: data.severity,
                message: data.message,
                score: data.score,
                negativeRate: data.negativeRate,
                volumeSpike: data.volumeSpike,
                crisisRate: data.crisisRate,
                lastDetectedAt: new Date()
            }
        });
    }

    return prisma.crisis.create({
        data: {
            projectId,
            activeKey,
            severity: data.severity,
            message: data.message,
            score: data.score,
            negativeRate: data.negativeRate,
            volumeSpike: data.volumeSpike,
            crisisRate: data.crisisRate
        }
    });
};