import MentionCard from '@/components/InsightStream/WarRoom/MentionCard';
import MentionsFilter from '@/components/InsightStream/WarRoom/MentionsFilter'
import MentionsPagination from '@/components/InsightStream/WarRoom/MentionsPagination';
import WarRoomHead from '@/components/InsightStream/WarRoom/WarRoomHead'
import { auth } from '@/lib/auth'
import { getMentions } from '@/lib/InsightStream/mentions/queries'
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

const WarRoomPage = async (
    { searchParams }: {
        searchParams: Promise<{
            filter?: string;
            page?: string;
        }>;
    }
) => {
    const session = await auth();
        
    const cookieStore = await cookies();
    const selectedProjectId = cookieStore.get('currentProjectId')?.value;
        
    const projects = await prisma.project.findMany({
        where: { userId: session?.user?.id },
        orderBy: { createdAt: 'asc' },
        select: { id: true },
    });
        
    const project = projects.find((item) => item.id === selectedProjectId) ?? projects[0];

    const params = await searchParams;

    const allowedFilters = [
        "ALL",
        "POSITIVE",
        "NEGATIVE",
        "NEUTRAL",
        "CRISIS",
    ] as const;

    const filter = allowedFilters.includes(
        params.filter as typeof allowedFilters[number]
    ) ? params.filter as typeof allowedFilters[number] : "ALL";

    const parsedPage = Number(params.page);

    const page = Number.isSafeInteger(parsedPage) && parsedPage > 0
        ? parsedPage
        : 1;

    const limit = 9;

    const { mentions, pagination } = await getMentions({
        projectId: project.id,
        filter,
        page,
        limit,
    });
    return (
        <div className='h-full p-3'>
            <WarRoomHead />
            <MentionsFilter activeFilter={filter} />
            <div className='w-full flex-center my-5'>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {
                        mentions.map((mention) => (
                            <MentionCard key={mention.id} mention={mention} />
                        ))
                    }
                </div>
            </div>
            <MentionsPagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                hasNextPage={pagination.hasNextPage}
                hasPreviousPage={pagination.hasPreviousPage}
            />
        </div>
    )
}

export default WarRoomPage