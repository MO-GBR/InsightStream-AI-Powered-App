'use client';

import { InsightStreamLinks } from '@/constants'
import { usePathname } from 'next/navigation';
import React from 'react'
import Logo from '../Logo';
import { useSession } from 'next-auth/react';
import { LayoutDashboard, MessageCircle, Files, Shield, Activity, Zap } from 'lucide-react';

const Sidebar = () => {
    const pathname = usePathname();

    const { data: session } = useSession();

    return (
        <div
            className='w-[18rem] h-full min-h-32 bg-black border-r border-green-600 max-w-xs p-6 hidden md:block'
        >
            <div className='flex-center flex-col p-5'>
                <div className='flex-center'>
                    <div className="group flex items-center gap-3 bg-[#141414] rounded-[10px] mb-3">
                        <Logo square="h-8 w-8" dot="h-2 w-2" />
                        <span className="text-sm font-bold tracking-[0.2em] text-white">
                            INSIGHT<span className="text-[#0fff37]">STREAM</span>
                        </span>
                    </div>
                </div>
                <span className='text-green-300'>Hi, {session?.user?.name}</span>
            </div>
            <div className='flex flex-col p-2'>
                {
                    InsightStreamLinks.map((link, index) => (
                        <a 
                            key={index} 
                            href={link.href} 
                            className={`decoration-0 my-2 p-2 pl-0 rounded-[8px] flex gap-2 ${pathname === link.href ? 'bg-green-950 text-[#0fff37] font-bold' : 'text-white hover:bg-gray-700'}`}
                        >
                            {pathname === link.href && <div className='h-6 w-[4px] bg-[#0fff37] rounded-xl' />}
                            {index === 0 && <LayoutDashboard color={pathname === link.href ? '#0fff37' : '#fff'} />}
                            {index === 1 && <MessageCircle color={pathname === link.href ? '#0fff37' : '#fff'} />}
                            {index === 2 && <Shield color={pathname === link.href ? '#0fff37' : '#fff'} />}
                            {index === 3 && <Files color={pathname === link.href ? '#0fff37' : '#fff'} />}
                            {index === 4 && <Zap color={pathname === link.href ? '#0fff37' : '#fff'} />}
                            {index === 5 && <Activity color={pathname === link.href ? '#0fff37' : '#fff'} />}
                            {link.name}
                        </a>
                    ))
                }
            </div>
        </div>
    )
}

export default Sidebar