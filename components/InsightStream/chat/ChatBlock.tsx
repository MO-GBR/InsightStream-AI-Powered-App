'use client';

import { convertDate } from '@/lib/utils/Date'
import { ChatMessage } from '@/types'
import React, { useState, useRef, useEffect } from 'react'
import Logo from '@/components/Logo'
import { BotMessage, UserMessage } from './Messages';

const ChatBlock = ({ messages }: { messages: ChatMessage[] }) => {
    const [ isCopiedUser, setIsCopiedUser ] = useState(false);
    const [ isCopiedAI, setIsCopiedAI ] = useState(false);

    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });
    }, [messages]);
    
    const handleCopy = async (text: string, role: string) => {
        try {
            await navigator.clipboard.writeText(text);
            if(role === 'AI') {
                setIsCopiedAI(true);
                setTimeout(() => setIsCopiedAI(false), 2000); // Reset after 2 seconds
            } else {
                setIsCopiedUser(true);
                setTimeout(() => setIsCopiedUser(false), 2000); // Reset after 2 seconds
            }
        } catch (error) {
            console.error("Failed to copy text: ", error);
        }
    };

    return (
        <div className='flex-center flex-col min-h-[64vh]'>
            {
                messages?.length === 0
                    ? (
                        <div className='flex-center flex-col gap-5'>
                            <div
                                className="group flex-center flex-col gap-8"
                            >
                                <Logo square="h-20 w-20" dot="h-6 w-6" />

                                <span className="text-sm font-bold tracking-[0.2em] text-white">
                                    INSIGHT<span className="text-[#0fff37]">STREAM</span>
                                </span>
                            </div>
                            <span className='text-sm text-muted-foreground'>No conversations yet. Ask your first question.</span>
                        </div>
                    )
                    : (
                        messages.map((message) => (
                            <div key={message.id} className='space-y-2 p-3'>
                                <UserMessage content={message.input} />
                                <p className='text-xs text-gray-300 flex items-center justify-end gap-3'>
                                    <span className='cursor-pointer' onClick={() => handleCopy(message.input, 'user')}>{isCopiedUser ? "✔ Copied!" : "❐ Copy"}</span>
                                    <span>{convertDate(message.createdAt)}</span>
                                </p>
                                <BotMessage content={message.response} />
                                <p className='text-xs text-gray-300 flex items-center justify-start gap-3'>
                                    <span>{convertDate(message.createdAt)}</span>
                                    <span className='cursor-pointer' onClick={() => handleCopy(message.response, 'AI')}>{isCopiedAI ? "✔ Copied!" : "❐ Copy"}</span>
                                </p>
                            </div>
                        ))
                    )
            }
            <div ref={bottomRef} />
        </div>
    )
}

export default ChatBlock