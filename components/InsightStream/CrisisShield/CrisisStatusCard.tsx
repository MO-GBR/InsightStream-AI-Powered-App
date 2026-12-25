'use client';

import { cn } from '@/lib/utils';
import { AlertType } from '@/types';
import gsap from 'gsap';
import React, { useEffect, useRef } from 'react'
import { LucideShield, Activity, Smile, Siren } from 'lucide-react'

const riskStyles = {
    LOW: {
        color: "text-green-500",
        bg: "bg-green-500/10",
        shield: '#0fff75',
        border: 'border-[#0fff75]'
    },
    MEDIUM: {
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        shield: '#f2ff00',
        border: 'border-[#f2ff00]'
    },
    HIGH: {
        color: "text-red-500",
        bg: "bg-red-500/10",
        shield: '#ff0000',
        border: 'border-[#ff0000]'
    },
    INSUFFICIENT_DATA: {
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        shield: '#00ff',
        border: 'border-[#00ff]'
    }
};

type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "INSUFFICIENT_DATA";

interface CrisisStatusCardProps {
    risk: string;
    spike: string;
    message?: string;
};

// { risk, mentionsSpike, message }: AlertType

const CrisisStatusCard = ({ risk, mentionsSpike, mentionsCount, message }: AlertType) => {
    const style = riskStyles[risk as RiskLevel];

    const cardRef = useRef<HTMLDivElement>(null);
    const shield = useRef<HTMLDivElement>(null);

    let Glow: string;
    if(risk === 'HIGH') Glow = '0 0 25px rgba(244,63,94,0.4)';
    if(risk === 'MEDIUM') Glow = '0 0 25px rgba(255, 238, 0, 0.4)';
    if(risk === 'LOW') Glow = '0 0 25px rgba(9, 255, 0, 0.644)';
    if(risk === 'INSUFFICIENT_DATA') Glow = '0 0 25px rgba(0, 150, 255, 0.644)';

    useEffect(() => {
        gsap.to(cardRef.current, {
            boxShadow: Glow,
            repeat: -1,
            yoyo: true,
            duration: 1.5,
            ease: "sine.inOut"
        })
        gsap.to(shield.current, {
            boxShadow: Glow,
            repeat: -1,
            yoyo: true,
            duration: 1.5,
            ease: "sine.inOut"
        })
    }, [risk]);

    return (
        <div className={
            cn(
                "relative rounded-xl border border-gray-900 m-5 p-8 overflow-hidden flex max-lg:flex-col max-lg:items-center max-lg:justify-center gap-8",
                style.bg
            )
        } ref={cardRef}>
            <div className={`flex-center border rounded-full p-12 w-60 h-60 flex-col ${style.border}`} ref={shield}>
                <LucideShield size={100} color={style.shield} />
                <div className={
                    cn(
                        "font-bold tracking-tight",
                        style.color
                    )
                }>
                    {
                        risk !== 'INSUFFICIENT_DATA'
                            ? `${risk} Risk`
                            : 'No Enough Data'
                    }
                </div>
            </div>
            <div>
                <div className='border p-1 border-[#0fff73] bg-green-700 rounded-full flex-center gap-2 w-fit px-2 mb-3'>
                    <div className='rounded-full h-3 w-3 bg-[#0fff37]' />
                    <span className='font-bold text-white'>Active</span>
                </div>
                <h1 className='text-2xl font-bold'>Crisis Shield is <span className={style.color}>Monitoring</span></h1>
                <h2 className='text-gray-400 text-sm'>Tracking sentiment across Reddit, X, News and more...</h2>
                <div className='flex gap-3 my-5'>
                    <div className='flex-center gap-2'>
                        <Activity color='#13FF00' />
                        <div className='flex-col'>
                            <p className='text-xl font-bold'>{mentionsCount}</p>
                            <p className='text-sm text-gray-500'>Mentions Monitored</p>
                        </div>
                    </div>
                    <div className='h-12 w-[2px] bg-green-700 rounded-xl' />
                    <div className='flex-center gap-2'>
                        <Smile color='#F2FF00' />
                        <div className='flex-col'>
                            <p className='text-xl font-bold'>{mentionsSpike}</p>
                            <p className='text-sm text-gray-500'>Overall Sentiment</p>
                        </div>
                    </div>
                    <div className='h-12 w-[2px] bg-green-700 rounded-xl' />
                    <div className='flex-center gap-2'>
                        <Siren color='#FF0000' />
                        <div className='flex-col'>
                            <p className='text-xl font-bold'>0</p>
                            <p className='text-sm text-gray-500'>Active Alerts</p>
                        </div>
                    </div>
                </div>
                <div className='p-2 rounded-xl border bg-gray-900 text-white'>
                    {message}
                </div>
                <div className="mt-4 text-xs text-muted-foreground">
                    Last scan: 30 minutes ago
                </div>
            </div>
        </div>
    )
}

export default CrisisStatusCard