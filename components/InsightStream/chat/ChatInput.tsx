'use client';

import { apiFetcher } from '@/lib/utils/API_Fetcher';
import { useProjectStore } from '@/lib/zustand/ProjectStore';
import React, { SubmitEventHandler, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation'
import { Send, Loader } from 'lucide-react';

const ChatInput = () => {
    const { currentProject } = useProjectStore();
    const [question, setQuestion] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const projectId = currentProject?.id;

    const router = useRouter();

    const hasProject = useMemo(() => Boolean(projectId), [projectId]);

    const handleAsk = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!projectId || !question.trim() || isLoading) return;

        try {
            setIsLoading(true);

            await apiFetcher('/api/knowledge/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    projectId,
                    query: question.trim(),
                }),
            });
        } catch (error) {
            console.log('Ask Error:', error)
        } finally {
            setIsLoading(false);
            setQuestion('');
            router.refresh();
        }
    };
    return (
        <form className='flex gap-2 border p-4 rounded-xl my-5 w-[85%] bg-black' onSubmit={handleAsk}>
            <input
                className='w-full border-0 outline-none bg-transparent p-2 text-sm text-white placeholder:text-muted'
                placeholder='Ask anything from your knowledge vault...'
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                disabled={!hasProject || isLoading}
            />
            <button
                type='submit'
                className='rounded-full border p-2 disabled:opacity-60 flex-center'
                disabled={!hasProject || isLoading || !question.trim()}
            >
              {isLoading ? <Loader /> : <Send />}
            </button>
        </form>
    )
}

export default ChatInput