import { createBriefing } from "../InsightStream/briefing/createBriefing";
import { processCrisisDetection } from "../InsightStream/crisis/processDetection";
import { runSentimentPipeline } from "../InsightStream/sentiment/sentimentPipeline";
import { fetchRedditPosts } from "../InsightStream/services/posts/Reddit-Scraper";
import { fetchRSSMentions } from "../InsightStream/services/posts/RSS";
import { registerHandler } from "./registry";
import { AppEvent } from "./types";

const analyzeMentionsHandler = async (event: AppEvent<"MENTION_CREATED">) => {
    const { mentionId } = event.payload;
    await runSentimentPipeline(mentionId);
};

const redditMentionsHandler = async (event: AppEvent<"SCRAPE_REQUESTED">) => {
    const { keyword, projectId } = event.payload;
    await fetchRedditPosts({keyword, projectId});
};

const rssMentionsHandler = async (event: AppEvent<"SCRAPE_REQUESTED">) => {
    const { keyword, projectId } = event.payload;
    await fetchRSSMentions(keyword, projectId);
};

const detectCrisisHandler = async (event: AppEvent<"CRISIS_SCAN_REQUESTED">) => {
    const { projectId } = event.payload;
    await processCrisisDetection(projectId);
};

const briefingHandler = async (event: AppEvent<"BRIEFING_REQUESTED">) => {
    const { projectId } = event.payload;
    await createBriefing(projectId);
};

export const registerIngestionHandlers = () => {
    registerHandler(
        "SCRAPE_REQUESTED",
        "fetch-reddit-mentions",
        redditMentionsHandler
    );

    registerHandler(
        "SCRAPE_REQUESTED",
        "fetch-rss-mentions",
        rssMentionsHandler
    );
};

export const registerAnalysisHandlers = () => {
    registerHandler(
        "MENTION_CREATED",
        "mention-analysis",
        analyzeMentionsHandler
    );
};

export const registerCrisisHandlers = () => {
    registerHandler(
        "CRISIS_SCAN_REQUESTED",
        "detect-crisis",
        detectCrisisHandler
    );
};

export const registerBriefingHandlers = () => {
    registerHandler(
        "BRIEFING_REQUESTED",
        "generate-briefing",
        briefingHandler
    );
};

export const registerAllHandlers = () => {
    registerIngestionHandlers();
    registerAnalysisHandlers();
    registerCrisisHandlers();
    registerBriefingHandlers();
};