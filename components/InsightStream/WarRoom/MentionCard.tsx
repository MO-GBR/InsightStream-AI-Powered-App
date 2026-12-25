'use client';

import { MentionType } from '@/types'
import React, { useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const MentionCard = ({ mention }: { mention: MentionType }) => {
    const [ isCopied, setIsCopied ] = useState(false);
    
    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(mention.generatedResponse || '');
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
        } catch (error) {
            console.error("Failed to copy text: ", error);
        }
    };
    return (
        <div className='bg-black border rounded-xl p-3 flex-center flex-col'>
            <div className='flex justify-between items-center w-full border-b py-3 mb-2'>
                <Link href={mention.url ?? '/'} className='text-white hover:text-blue-300 underline flex gap-1 cursor-pointer'>Open Post <ExternalLink /></Link>
                <div
                    style={{ backgroundColor: mention.analysis?.vibeColor }}
                    className='rounded-full p-2 px-4 font-bold'
                >{mention.analysis?.label}</div>
            </div>
            <p className='h-60 overflow-hidden'>{mention.content}</p>
            <p className='bg-gray-800 rounded-xl p-2 text-white h-40 overflow-hidden'>
                <div className='cursor-pointer' onClick={handleCopy}>
                    {
                        isCopied ? <Check /> : <Copy />
                    }
                </div>
                {mention.generatedResponse}
            </p>
        </div>
    )
}

export default MentionCard