import { MessageCircle, Clock3 } from 'lucide-react';
import { CrisisType } from '@/types';
import { convertDate } from '@/lib/utils/Date';

const severityStyles = {
    text: {
        LOW: "text-blue-500",
        MEDIUM: "text-yellow-500",
        HIGH: "text-red-500",
    },
    icons: {
        LOW: "ℹ️",
        MEDIUM: "⚠️",
        HIGH: "🚨"
    },
    bg: {
        LOW: 'bg-[#4595FF]',
        MEDIUM: 'bg-[#ADA52A]',
        HIGH: 'bg-[#FF6363]'
    },
    heads: {
        LOW: 'Rising Negative Discussions',
        MEDIUM: 'Increase Negative Mentions',
        HIGH: 'Sudden Sentiment Drop'
    }
};

const AlertItem = ({
    message,
    severity,
    createdAt
}: CrisisType) => {
    const icon = severityStyles.icons[severity as keyof typeof severityStyles.icons];
    const text = severityStyles.text[severity as keyof typeof severityStyles.text];
    const bg = severityStyles.bg[severity as keyof typeof severityStyles.bg];
    const alert = severityStyles.heads[severity as keyof typeof severityStyles.heads];
    const time = convertDate(createdAt);

    return (
        <div className='flex items-center gap-4 py-3 max-lg:p-3 border border-gray-500 rounded-xl'>
            <div className={`p-3 mx-2 w-10 h-10 rounded-full flex-center ${bg} max-lg:hidden`}>{icon}</div>
            <div className='flex items-center justify-between gap-10 max-lg:flex-col'>
                <div className='flex flex-col'>
                    <div className={`px-4 py-1 font-bold text-[10px] w-fit rounded-full ${bg}`}>{severity} RISK</div>
                    <div className={`font-bold text-xl ${text}`}>{alert}</div>
                    <div className='text-gray-500'>{message}</div>
                </div>
                <div className='h-10 w-[2px] bg-gray-700 rounded-xl max-lg:hidden' />
                <div className='flex flex-col items-start gap-2 max-lg:flex-row max-lg:justify-between'>
                    <div className='flex-center gap-1'>
                        <MessageCircle />
                        <span className='text-gray-400'>Reddit | News</span>
                    </div>
                    <div className='flex-center gap-1'>
                        <Clock3 />
                        <span className='text-gray-400'>{time}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AlertItem