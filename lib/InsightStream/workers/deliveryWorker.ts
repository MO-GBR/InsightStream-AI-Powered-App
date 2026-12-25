import { getHandler } from "@/lib/events/registry";
import { AppEvent, EventName } from "@/lib/events/types";
import { prisma } from "@/lib/prisma";

const getPendingDeliveries = async (
    batchSize = 10,
    consumers?: string[]
) => {
    return await prisma.eventDelivery.findMany({
        where: {
            status: "PENDING",
            attempts: { lt: 3 },

            ...(consumers?.length
                ? { consumer: { in: consumers } }
                : {})
        },
        orderBy: {
            createdAt: "asc"
        },
        take: batchSize
    });
};

const claimDelivery = async (deliveryId: string) => {
    const result = await prisma.eventDelivery.updateMany({
        where: {
            id: deliveryId,
            status: "PENDING",
            attempts: {
                lt: 3
            }
        },
        data: {
            status: "PROCESSING",
            attempts: {
                increment: 1
            },
            lockedAt: new Date(),
            processedAt: new Date()
        }
    });

    return result.count === 1;
};

const completeDelivery = async (deliveryId: string) => {
    await prisma.eventDelivery.updateMany({
        where: { id: deliveryId },
        data: {
            status: "COMPLETED",
            availableAt: new Date(),
            lockedAt: null,
            lastError: null
        }
    });
};

const failDelivery = async (
    deliveryId: string,
    error: unknown,
    attempts: number
) => {
    const message = error instanceof Error
        ? error.message
        : String(error);

    const isFinalFailure = attempts >= 3;

    await prisma.eventDelivery.update({
        where: { id: deliveryId },
        data: {
            status: isFinalFailure ? "FAILED" : "PENDING",
            lastError: message,
            lockedAt: null
        }
    });
};

export const recoverStaleDeliveries = async () => {
    const staleTime = new Date(
        Date.now() - 5 * 60 * 1000
    );

    const result = await prisma.eventDelivery.updateMany({
        where: {
            status: "PROCESSING",
            lockedAt: {
                lt: staleTime
            }
        },
        data: {
            status: "PENDING",
            lockedAt: null
        }
    });

    return result.count;
};

type DeliveryWorkerOptions = {
    batchSize?: number;
    maxBatches?: number;
    consumers?: string[];
};

export const runDeliveryWorker = async ({
    batchSize = 10,
    maxBatches = 5,
    consumers
}: DeliveryWorkerOptions = {}) => {

    const recovered = await recoverStaleDeliveries();

    let completed = 0;
    let failed = 0;
    let skipped = 0;
    let fetched = 0;

    for (let batch = 0; batch < maxBatches; batch++) {

        const deliveries = await getPendingDeliveries(
            batchSize,
            consumers
        );

        if (!deliveries.length) break;

        fetched += deliveries.length;

        for (const item of deliveries) {
            const claimed = await claimDelivery(item.id);

            if (!claimed) {
                skipped++;
                continue;
            }

            try {
                const delivery = await prisma.eventDelivery.findUnique({
                    where: { id: item.id },
                    include: { event: true }
                });

                if (!delivery) {
                    throw new Error("Delivery not found");
                }

                const handler = getHandler(
                    delivery.event.type as EventName,
                    delivery.consumer
                );

                if (!handler) {
                    throw new Error(
                        `Handler not found: ${delivery.consumer}`
                    );
                }

                await handler.execute(
                    delivery.event as AppEvent<EventName>
                );

                await completeDelivery(delivery.id);
                completed++;

            } catch (error) {
                await failDelivery(
                    item.id,
                    error,
                    item.attempts + 1
                );

                failed++;
            }
        }
    }

    return {
        success: failed === 0,
        fetched,
        completed,
        failed,
        skipped,
        recovered
    };
};