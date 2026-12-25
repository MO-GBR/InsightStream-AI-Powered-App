'use client';

import React from 'react'
import { Sparkles } from 'lucide-react';
import { useToggleStore } from '@/lib/zustand/ToggleStore';
import gsap from "gsap";

const ToggleSideBar = () => {
    const { open: openSideMenu, toggle: toggleSideMenu } = useToggleStore();

    const handleMenu = () => {
        const tl = gsap.timeline({
            onStart: () => toggleSideMenu()
        });

        tl.to(
            '.menu',
            { x: openSideMenu ? 300 : 0 }
        )
    };
    return (
        <div className='block md:hidden text-xl text-white transition-colors cursor-pointer border border-green-600 rounded-full p-2 m-2 hover:text-[#0fff37]' onClick={handleMenu}>
            <Sparkles />
        </div>
    )
};

export default ToggleSideBar