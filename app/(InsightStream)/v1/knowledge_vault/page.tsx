import VaultDocuments from '@/components/InsightStream/KnowledgeVault/VaultDocuments'
import VaultStats from '@/components/InsightStream/KnowledgeVault/VaultStats'
import VaultUpload from '@/components/InsightStream/KnowledgeVault/VaultUpload'
import React from 'react'
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { convertDate } from '@/lib/utils/Date';

const KnowledgeVault = async () => {
    const session = await auth();
    
    const documents = await prisma.document.findMany({
        where: {
            project: {
                userId: session?.user?.id
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    const chunks = await prisma.chunk.findMany({
        where: {
            document: {
                project: {
                    userId: session?.user?.id
                }
            }
        }
    });

    const lastDoc = () => {
        if(documents.length > 0) {
            const doc: Date = documents[documents.length - 1].createdAt;
            return convertDate(doc);
        };

        return 'No Documents';
    };

    const time = lastDoc();

    return (
        <div className='space-y-6 p-5'>
            <h1 className="text-3xl font-bold">
                Knowledge Vault
            </h1>
            <VaultUpload />
            <VaultDocuments documents={documents} />
            <VaultStats documents={documents.length} tokens={chunks.length} last={time} />
        </div>
    )
}

export default KnowledgeVault