import { ChatMessage } from '@/types';
import React from 'react'

import { apiFetcher } from '@/lib/utils/API_Fetcher';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import ChatBlock from './ChatBlock';
import ChatInput from './ChatInput';

const mdResponse = `
# **AI Response**
This is a sample response from the AI. It can include **bold text**, *italic text*, and even [links](https://example.com).

_Bonding_ is a great way to enhance your understanding of concepts.

You can also include blocks:

\`\`\`javascript
console.log("Hello, world!");
\`\`\`
`;

const fakeMessages: ChatMessage[] = [
    {
        id: '1',
        input: 'User message',
        response: mdResponse,
        createdAt: new Date()
    },
    {
        id: '2',
        input: 'User message',
        response: mdResponse,
        createdAt: new Date()
    },
    {
        id: '3',
        input: 'User message',
        response: mdResponse,
        createdAt: new Date()
    },
    {
        id: '4',
        input: 'User message',
        response: mdResponse,
        createdAt: new Date()
    },
    {
        id: '5',
        input: 'User message',
        response: mdResponse,
        createdAt: new Date()
    }
];

const ChatWindow = async () => {
    const cookieStore = await cookies();
    const selectedProjectId = cookieStore.get('currentProjectId')?.value;
    // const response = await apiFetcher(`/api/knowledge/chat?projectId=${selectedProjectId}`);

    const messages = await prisma.conversationMemory.findMany({
        where: {
            projectId: selectedProjectId
        },
        orderBy: { createdAt: 'asc' },
        take: 50,
    });

    return (
        <div className='flex-center flex-col w-full'>
            <div className='overflow-y-scroll h-[70vh] p-4 w-full chat-window'>
                <ChatBlock messages={messages} />
            </div>
            <ChatInput />
        </div>
    )
}

export default ChatWindow