import React from 'react'
import AlertItem from './AlertItem';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { Flame } from "lucide-react";
import { CrisisType } from '@/types';

const A = [
    {
        id: 1,
        alert: 'Sudden Sentiment Drop',
        message: 'Mentions about your brand dropped sharply from 68% to 21% in the last 30 minutes',
        severity: 'HIGH',
        source: 'Reddit',
        time: '18m ago'
    },
    {
        id: 2,
        alert: 'Increase Negative Mentions',
        message: 'Negative sentiment increased by 34% compared to the last 2 hours',
        severity: 'MEDIUM',
        source: 'News',
        time: '43m ago'
    },
    {
        id: 3,
        alert: 'Rising Negative Discussions',
        message: 'Negative discussion about pricing are increasing (+12%) in the last 6 hours',
        severity: 'LOW',
        source: 'X (Twitter)',
        time: '7m ago'
    },
];

const AlertsFeed = async () => {
    const session = await auth();

    const ALERTS = await prisma.crisis.findMany({
        where: {
            project: {
                userId: session?.user?.id
            }
        }
    });

    return (
        <div className='rounded-t-xl border border-b-0 bg-black border-gray-500 p-6 mx-5'>
            <div className='flex gap-2 mb-4'>
                <div className='bg-red-800 p-2 w-fit flex-center rounded-full'>
                    <Flame color='#fb485f' />
                </div>
                <div>
                    <h3>Active Alerts</h3>
                    <p className='text-gray-700 text-sm'>Crisis shield monitors sentiment 24/7 and alerts before problems escalate</p>
                </div>
            </div>
            <div className='flex flex-col gap-2'>
                {
                    ALERTS.length > 0
                        ? (
                            ALERTS.map((alert) => (
                                <AlertItem
                                    key={alert.id}
                                    id={alert.id}
                                    score={alert.score}
                                    negativeRate={alert.negativeRate}
                                    crisisRate={alert.crisisRate}
                                    projectId={alert.projectId}
                                    volumeSpike={alert.volumeSpike}
                                    message={alert.message}
                                    severity={alert.severity}
                                    createdAt={alert.createdAt}
                                />
                            ))
                        )
                        : (
                            <div className='text-sm text-muted-foreground py-10 text-center'>
                                No active alerts. Your project is safe! 🎉
                            </div>
                        )
                }
            </div>
        </div>
    )
}

export default AlertsFeed