
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation';
import React from 'react'
import { cookies } from 'next/headers';
import CrisisCard from '@/components/InsightStream/Dashboard/CrisisCard';
import SummaryCard from '@/components/InsightStream/Dashboard/SummaryCard';
import HeatmapCard from '@/components/InsightStream/Dashboard/HeatmapCard';
import VibeCard from '@/components/InsightStream/Dashboard/VibeCard';
import BriefingAudioPlayer from '@/components/InsightStream/Dashboard/BriefingAudioPlayer';
import AllPluses from '@/components/InsightStream/Dashboard/AllPluses';
import { prisma } from '@/lib/prisma';
import { scanRisk } from '@/lib/InsightStream/crisis/riskCrisis';
import BriefingAudio from '@/components/InsightStream/Dashboard/BriefingAudio';
import AddProject from '@/components/InsightStream/Dashboard/AddProject';
import Modal from '@/components/InsightStream/Modal';

const Dashboard = async () => {
    const session = await auth();

    const cookieStore = await cookies();
    const selectedProjectId = cookieStore.get('currentProjectId')?.value;

    const projects = await prisma.project.findMany({
        where: { userId: session?.user?.id },
        orderBy: { createdAt: 'asc' },
        select: { id: true },
    });

    const project = projects.find((item) => item.id === selectedProjectId) ?? projects[0];

    const Alert = await scanRisk(project?.id);

    return (
        <div className='w-full max-lg:flex-center'>
            <div className='w-full p-5 grid grid-cols-3 gap-6 max-lg:flex max-lg:flex-col'>
                <SummaryCard />
                <BriefingAudio />
                <HeatmapCard />
                <VibeCard />
                <AddProject />
                <Modal />
                {
                    (
                        Alert !== null &&
                        Alert.risk !== "LOW" && 
                        Alert.risk !== "INSUFFICIENT_DATA" 
                    ) && <CrisisCard mentionsSpike={Alert.mentionsSpike} topKeyword={Alert.topKeyword} /> 
                }
                <AllPluses />
            </div>
        </div>
    )
}

export default Dashboard