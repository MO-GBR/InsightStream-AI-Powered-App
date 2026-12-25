import { registerAllHandlers } from "@/lib/events/handlers";
import { runDeliveryWorker } from "@/lib/InsightStream/workers/deliveryWorker";
import { NextResponse } from "next/server";

export const maxDuration = 60;

export async function GET(request: Request) {
    // Verify CRON_SECRET first

    try {
        registerAllHandlers();
        const result = await runDeliveryWorker({});
        return NextResponse.json(result);
    } catch (error) {
        console.error("DELIVERY WORKER ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: "Delivery worker failed"
            },
            { status: 500 }
        );
    }
}