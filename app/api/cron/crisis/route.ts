import { auth } from '@/lib/auth';
import { crisesDetectionWorker } from '@/lib/InsightStream/workers/crisisWorker';
import { NextResponse } from 'next/server';
import { registerCrisisHandlers } from "@/lib/events/handlers";
import { runDeliveryWorker } from "@/lib/InsightStream/workers/deliveryWorker";

// Crisis detection route
export async function POST() {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        };

        registerCrisisHandlers();

        const result = await crisesDetectionWorker(session.user.id);
        
        const deliveryResult = await runDeliveryWorker({
            consumers: ["detect-crisis"]
        });
        
        return NextResponse.json({
            detection: result,
            delivery: deliveryResult
        }, {
            status: result.success ? 200 : 207
        });
        
    } catch (error) {
        console.error("CRISIS ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                error: "Crisis detection failed"
            },
            { status: 500 }
        );
    }
};