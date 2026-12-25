import AlertsFeed from '@/components/InsightStream/CrisisShield/AlertsFeed';
import CrisisShieldHeader from '@/components/InsightStream/CrisisShield/CrisisShieldHeader';
import CrisisStatusCard from '@/components/InsightStream/CrisisShield/CrisisStatusCard';
import { auth } from '@/lib/auth';
import { scanRisk } from '@/lib/InsightStream/crisis/riskCrisis';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import React from 'react'

const page = async () => {
    const session = await auth();
    
    const cookieStore = await cookies();
    const selectedProjectId = cookieStore.get('currentProjectId')?.value;
    
    const projects = await prisma.project.findMany({
        where: { userId: session?.user?.id },
        orderBy: { createdAt: 'asc' },
        select: { id: true },
    });
    
    const project = projects.find((item) => item.id === selectedProjectId) ?? projects[0];
    
    const Alert = await scanRisk(project.id);
    
    const x = Alert?.currentCount || 0;
    const y = Alert?.previousCount || 0;

    const activeAlerts = await prisma.crisis.findMany({
        where: { projectId: project.id }
    });
    
    return (
        <div>
            <CrisisShieldHeader />
            <CrisisStatusCard
                risk={Alert?.risk} 
                mentionsSpike={Alert?.mentionsSpike} 
                message={Alert?.message} 
                mentionsCount={x + y}
            />
            <AlertsFeed />
        </div>
    )
}

export default page