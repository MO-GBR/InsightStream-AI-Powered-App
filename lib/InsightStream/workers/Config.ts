export const WORKER_CONFIG = {
    postsIngestion: {
        name: "posts-ingestion",
        intervalMinutes: 5,
        batchSize: 10
    },

    crisisDetection: {
        name: "crisis-detection",
        intervalMinutes: 5,
        batchSize: 10
    },

    audioBriefing: {
        name: "audio-briefing",
        batchSize: 5
    },

    cleanup: {
        name: "cleanup",
        intervalHours: 24,
        batchSize: 500
    }
} as const;

export const RETENTION_POLICY = {
    mentions: 90,
    events: 30,
    failedEvents: 30,
    deadLetterEvents: 90,
    briefings: 90,
    readNotifications: 30,
    resolvedCrises: 180
} as const;