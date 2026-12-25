import { JsonValue } from '@/types';

export type EventPayloadMap = {
    
    // =========================================
    // SCRAPING EVENTS
    // =========================================

    SCRAPE_REQUESTED: {
        userId: string
        projectId: string;
        keyword: string;
    };

    SCRAPE_STARTED: {
        projectId: string;
        keyword: string;
    };

    SCRAPE_COMPLETED: {
        projectId: string;
        fetchedCount: number;
        createdCount: number;
    };

    SCRAPE_FAILED: {
        projectId: string;
        error: string;
    };

    MENTION_CREATED: {
        mentionId: string;
        projectId: string;
        source: string;
    };

    MENTION_UPDATED: {
        mentionId: string;
        projectId: string;
        changes: Record<string, JsonValue>;
    };

    // =========================================
    // AI ANALYSIS EVENTS
    // =========================================

    ANALYSIS_REQUESTED: {
        mentionId: string;
        projectId: string;
    };

    MENTION_ANALYZED: {
        mentionId: string;
        analysisId: string;
        projectId: string;
        sentiment: string;
        score: number;
        isCrisis: boolean;
    };

    ANALYSIS_FAILED: {
        mentionId: string;
        projectId: string;
        error: string;
    };

    AI_RESPONSE_GENERATED: {
        mentionId: string;
        projectId: string;
        responseId: string;
    };

    // =========================================
    // CRISIS EVENTS
    // =========================================

    CRISIS_SCAN_REQUESTED: {
        projectId: string;
        userId: string;
        reason: "SCHEDULED" | "NEW_MENTION" | "MANUAL";
    };

    CRISIS_SCAN_COMPLETED: {
        projectId: string;
        riskScore: number;
        hasCrisis: boolean;
    };

    CRISIS_DETECTED: {
        crisisId: string;
        projectId: string;
        severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
        score: number;
    };

    // =========================================
    // BRIEFING EVENTS
    // =========================================

    BRIEFING_REQUESTED: {
        projectId: string;
        userId: string;
        reason: "SCHEDULED" | "MANUAL" | "CRISIS";
    };

    BRIEFING_CREATED: {
        briefingId: string;
        projectId: string;
        userId: string;
        audioUrl: string | null;
    };

    BRIEFING_FAILED: {
        briefingId: string;
        projectId: string;
        error: string;
    };

    // =========================================
    // KNOWLEDGE VAULT EVENTS
    // =========================================

    DOCUMENT_UPLOAD_REQUESTED: {
        documentId: string;
        projectId: string;
    };

    DOCUMENT_PROCESSING_STARTED: {
        documentId: string;
        projectId: string;
    };

    DOCUMENT_CHUNKED: {
        documentId: string;
        projectId: string;
        chunkCount: number;
    };

    DOCUMENT_EMBEDDING_COMPLETED: {
        documentId: string;
        projectId: string;
        chunkCount: number;
    };

    DOCUMENT_PROCESSING_COMPLETED: {
        documentId: string;
        projectId: string;
    };

    DOCUMENT_PROCESSING_FAILED: {
        documentId: string;
        projectId: string;
        error: string;
    };

    // =========================================
    // CONVERSATION EVENTS
    // =========================================

    MESSAGE_RECEIVED: {
        conversationId: string;
        projectId: string;
        messageId: string;
    };

    AI_RESPONSE_REQUESTED: {
        conversationId: string;
        projectId: string;
        messageId: string;
    };

    AI_RESPONSE_COMPLETED: {
        conversationId: string;
        projectId: string;
        messageId: string;
        responseId: string;
    };

    AI_RESPONSE_FAILED: {
        conversationId: string;
        messageId: string;
        error: string;
    };

    MEMORY_CREATED: {
        memoryId: string;
        projectId: string;
    };

    // =========================================
    // NOTIFICATION EVENTS
    // =========================================

    NOTIFICATION_REQUESTED: {
        userId: string;
        projectId?: string;
        category: string;
        title: string;
        message: string;
        metadata?: Record<string, JsonValue>;
    };

    NOTIFICATION_CREATED: {
        notificationId: string;
        userId: string;
    };

    EMAIL_REQUESTED: {
        userId: string;
        template: string;
        data: Record<string, JsonValue>;
    };

    EMAIL_SENT: {
        userId: string;
        template: string;
        messageId: string;
    };

    EMAIL_FAILED: {
        userId: string;
        template: string;
        error: string;
    };

    // =========================================
    // CLEAN-UP EVENTS
    // =========================================
    CLEANUP_REQUESTED: {
        requestedBy?: string;
    };
};


export type EventName = keyof EventPayloadMap;

export type AppEvent<T extends EventName = EventName> = {
    [K in T]: {
        id: string;
        type: K;
        payload: EventPayloadMap[K];

        version: number;
        userId?: string | null;
        projectId?: string | null;

        correlationId?: string | null;
        causationId?: string | null;

        createdAt: Date;
    };
}[T];

export type EventHandler<T extends EventName> = (
    event: AppEvent<T>
) => Promise<void>;
