import { askRAG } from '@/lib/InsightStream/knowledge/RAG';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { projectId, query } = await request.json();

        if (typeof projectId !== 'string' || !projectId.trim()) {
            return NextResponse.json({ error: 'Missing projectId' }, { status: 400 });
        }

        if (typeof query !== 'string' || !query.trim()) {
            return NextResponse.json({ error: 'Missing query' }, { status: 400 });
        }

        const response = await askRAG(projectId, query);

        if (!response) {
            return NextResponse.json({ error: 'No response generated' }, { status: 500 });
        };
        
        return NextResponse.json({ message: response }, { status: 200 });
    } catch (error) {
        console.error('Error processing knowledge chat:', error);
        return NextResponse.json({ error: 'Failed to process knowledge chat' }, { status: 500 });
    }
};
