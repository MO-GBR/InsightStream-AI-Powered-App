import { auth } from '@/lib/auth';
import { briefingWorker } from '@/lib/InsightStream/workers/briefingWorker';
import { NextResponse } from 'next/server';
import { registerBriefingHandlers } from "@/lib/events/handlers";
import { runDeliveryWorker } from "@/lib/InsightStream/workers/deliveryWorker";

// AI Generated briefing route
export async function POST() {
    try {
        const session = await auth();
        
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        };

        registerBriefingHandlers();
        
        const result = await briefingWorker(session.user.id);
        
        const deliveryResult = await runDeliveryWorker({
            consumers: ["generate-briefing"]
        });

        return NextResponse.json({
            briefing: result,
            delivery: deliveryResult
        }, {
            status: result.success ? 200 : 207
        });

    } catch (error) {
        console.error("BRIEFING ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: "Briefing generation failed"
            },
            { status: 500 }
        );
    }
};