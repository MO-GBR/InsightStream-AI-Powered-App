import type { AppEvent, EventHandler, EventName } from './types';

type RegisteredHandler = {
    eventName: EventName;
    consumer: string;
    execute: (event: AppEvent<EventName>) => Promise<void>;
};

const registry: RegisteredHandler[] = [];

export const registerHandler = <T extends EventName>(
    eventName: T,
    consumer: string,
    handler: EventHandler<T>
) => {
    const existing = registry.some(
        item => 
            item.eventName === eventName &&
            item.consumer === consumer
    );

    if (existing) {
        throw new Error(`Duplicate event consumer: ${consumer}`);
    };

    registry.push({
        eventName,
        consumer,
        execute: event => handler(event as AppEvent<T>)
    });
};

export const getHandler = (
    eventName: EventName,
    consumer: string
) => {
    return registry.find(
        item =>
            item.eventName === eventName &&
            item.consumer === consumer
    );
};

export const getHandlers = (eventName: EventName) => {
    return registry.filter(
        item => item.eventName === eventName
    );
};

export const getAllHandlers = () => registry;