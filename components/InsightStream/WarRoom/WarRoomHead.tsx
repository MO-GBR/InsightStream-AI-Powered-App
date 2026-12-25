import React from 'react'
import { Zap, RefreshCw } from "lucide-react";

const WarRoomHead = () => {
    return (
        <div className='flex items-center justify-between max-lg:flex-col p-5'>
            <div className='flex'>
                <Zap size={40} color='#0fff73' />
                <div>
                    <h1 className='text-3xl'>War Room</h1>
                    <p className='text-gray-300'>Monitor negative mentions, analyze competitors, and take action fast</p>
                </div>
            </div>
            <div className='flex-center p-2 border rounded-full border-[#0fff35] max-lg:mt-3'>
                <div className='h-3 w-3 mr-2 rounded-full bg-[#0fff37] shadow-[0_0_15px_#0fff37]' />
                <div className='font-bold text-[#0fff37]'>LIVE</div>
                <div className='h-6 w-[2px] bg-green-700 rounded-xl mx-3' />
                <div className='text-sm text-gray-300 mr-2'>Last updated: 16:42</div>
                <RefreshCw />
            </div>
        </div>
    )
}

export default WarRoomHead