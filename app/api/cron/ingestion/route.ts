import { auth } from "@/lib/auth";
import { registerAnalysisHandlers, registerIngestionHandlers } from "@/lib/events/handlers";
import { runDeliveryWorker } from "@/lib/InsightStream/workers/deliveryWorker";
import { runIngestionWorker } from "@/lib/InsightStream/workers/ingestionWorker";
import { NextResponse } from "next/server";

// Posts ingestion route
export const maxDuration = 60;

export async function POST() {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        };

        registerIngestionHandlers();
        registerAnalysisHandlers();

        const result = await runIngestionWorker(session.user.id);

        const deliveryResult = await runDeliveryWorker({
            consumers: [
                "fetch-reddit-mentions",
                "fetch-rss-mentions",
                "mention-analysis"
            ]
        });

        return NextResponse.json({
            ingestion: result,
            delivery: deliveryResult
        }, {
            status: result.success ? 200 : 207
        });

    } catch (error) {
        console.error("INGESTION ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: "Ingestion failed"
            },
            { status: 500 }
        );
    }
}