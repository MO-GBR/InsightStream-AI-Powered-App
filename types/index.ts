import { prisma } from "@/lib/prisma";

export type NavLink = {
    name: string;
    href: string;
};

export type ButtonProps = {
    onClick?: () => void;
    href?: string;
    className?: string;
    px?: string;
    white?: boolean;
    children?: React.ReactNode;
};

export type FeatureType = {
    hashtag: string;
    title: string;
    description: string;
};

export type PricingPlan = {
    title: string;
    price: string;
    features: string[];
    popular?: boolean;
};

export type JsonValue =
    | string
    | number
    | boolean
    | null
    | JsonValue[]
    | { [key: string]: JsonValue };

export type SentimentLabel = "POSITIVE" | "NEGATIVE" | "NEUTRAL" | "CRISIS";

export type CrisisSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type CrisisStatus = "ACTIVE" | "ACKNOWLEDGED" | "RESOLVED";

export type BriefingStatus = "PENDING" | "GENERATING" | "COMPLETED" | "FAILED";

export type DocumentStatus = "UPLOADED" | "PROCESSING" | "COMPLETED" | "FAILED";

export type NotificationStatus = "UNREAD" | "READ" | "DISMISSED";

export type EventStatus = "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED" | "DEAD_LETTER";

export type EventPriority = "LOW" | "NORMAL" | "HIGH" | "CRITICAL";

export type UserType = {
    id: string;
    email: string;
    name: string | null;
    image: string | null;
    password: string | null;
    plan: string;
    createdAt: Date;
    updatedAt: Date;
};

export type ProjectType = {
    id: string;
    name: string;
    keyword: string;
    description: string | null;
    competitorKeyword: string | null;
    brandVoice: string;
    alertThreshold: number;
    userId: string;
    createdAt: Date;
    updatedAt: Date;

    // Relations

    mentions: MentionType[] | null;
    crises: CrisisType[] | null;
    briefings: BriefingType[] | null;
    documents: DocumentType[] | null;
    cursors: SourceCursorType[] | null;
};

export type MentionType = {
    id: string;
    externalId: string | null;
    content: string;
    source: string;
    author: string | null;
    isCompetitor: boolean;
    url: string | null;
    projectId: string;
    generatedResponse: string | null;
    createdAt: Date;

    // Relations

    project: ProjectType | null;
    analysis: AnalysisType | null;
};

export type AnalysisType = {
    id: string;
    mentionId: string;
    sentimentScore: number;
    label: string;
    vibeColor: string;
    summary: string;
    isCrisis: boolean;
    model: string | null;
    promptVersion: number;
    createdAt: Date;
};

export type SourceCursorType = {
    id: string;
    source: string;
    keyword: string;
    lastSeen: string | null;
    projectId: string;
    updatedAt: Date;
};

export type DocumentType = {
    error: string | null;
    id: string;
    fileName: string;
    type: string;
    status: DocumentStatus;
    projectId: string;
    createdAt: Date;
    updatedAt: Date;

    // Relations

    // chunks: ChunkType[] | null;
};

export type ChunkType = {
    id: string;
    content: string;
    embedding: number[];
    docId: string;
};

export type ConversationMemoryType = {
    id: string;
    projectId: string;
    input: string;
    response: string;
    createdAt: Date;
};

export type ConversationType = {
    id: string;
    projectId: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;

    // Relations

    messages: MessageType[] | null;
};

export type MessageType = {
    id: string;
    conversationId: string;
    role: string;
    content: string;
    createdAt: Date;
}

export type BriefingType = {
    error: string | null;
    id: string;
    summary: string;
    audioUrl: string | null;
    status: BriefingStatus;
    projectId: string;
    createdAt: Date;
    updatedAt: Date;
};

export type NotificationType = {
    id: string;
    userId: string;
    projectId: string | null;
    title: string;
    message: string;
    category: string;
    status: NotificationStatus;
    metadata: JsonValue | null;
    createdAt: Date;
    updatedAt: Date;
};

export type EventType = {
    id: string;
    type: string;
    version: number;
    payload: JsonValue;
    userId: string | null;
    projectId: string | null;
    correlationId: string | null;
    causationId: string | null;
    idempotencyKey: string | null;
    status: EventStatus;
    priority: EventPriority;
    attempts: number;
    maxAttempts: number;
    availableAt: Date;
    lockedAt: Date | null;
    lockedBy: string | null;
    lastError: string | null;
    createdAt: Date;
    processedAt: Date | null;
    updatedAt: Date;
};

export type CrisisType = {
    id: string;
    projectId: string;
    severity: CrisisSeverity;
    status: CrisisStatus;
    message: string;
    score: number;
    negativeRate: number;
    crisisRate: number;
    volumeSpike: number;
    activeKey: string | null;
    firstDetectedAt: Date;
    lastDetectedAt: Date;
    resolvedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
};

export type ProjectStore = {
    projects: ProjectType[];
    currentProject: ProjectType | null;

    setProjects: (projects: ProjectType[]) => void;
    setCurrentProject: (project: ProjectType) => void;

    fetchProjects: () => Promise<void>;
};

export type AlertType = {
    risk?: string;
    message?: string;
    mentionsCount?: number;
    mentionsSpike?: string;
    topKeyword?: string;
};

export type SentimentData = {
    score: number;
    sentiment: number;
    label: string;
    trend: "UP" | "DOWN" | "STABLE";
    distribution: {
        positive: number;
        neutral: number;
        negative: number;
    };
};

export type ChatMessage = {
    id: string;
    input: string;
    response: string;
    createdAt: Date;
};

export type ScrapeOptions = {
    keyword: string;
    limit?: number;
    projectId: string;
};

export type EmitOptions = {
    userId?: string;
    projectId?: string;
    correlationId?: string;
    causationId?: string;
    idempotencyKey?: string;
    priority?: "LOW" | "NORMAL" | "HIGH" | "CRITICAL";
    availableAt?: Date;
};