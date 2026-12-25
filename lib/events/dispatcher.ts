import { prisma } from "../prisma";
import { getHandlers } from "./registry";
import type { EventName } from './types';

export const prepareDeliveries = async (eventId: string) => {
    const event = await prisma.event.findUnique({
        where: { id: eventId }
    });

    if (!event) {
        throw new Error(`Event not found: ${eventId}`);
    }

    const handlers = getHandlers(event.type as EventName);

    if (!handlers.length) {
        return { created: 0 };
    }

    const result = await prisma.eventDelivery.createMany({
        data: handlers.map(handler => ({
            eventId: event.id,
            consumer: handler.consumer
        })),
        skipDuplicates: true
    });

    return { created: result.count };
};