import { EmitOptions } from '@/types';
import { prisma } from "../prisma";
import type { EventName, EventPayloadMap } from './types';
import { prepareDeliveries } from './dispatcher';

export const emitEvent = async <T extends EventName>(
    type: T,
    payload: EventPayloadMap[T],
    options: EmitOptions = {}
) => {
    const event = await prisma.event.create({
        data: {
            type,
            payload,
            userId: options.userId,
            projectId: options.projectId,
            correlationId: options.correlationId,
            causationId: options.causationId,
            idempotencyKey: options.idempotencyKey,
            priority: options.priority ?? "NORMAL",
            availableAt: options.availableAt
        }
    });

    await prepareDeliveries(event.id);

    return event;
};