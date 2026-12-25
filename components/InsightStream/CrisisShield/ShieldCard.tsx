import React from 'react'
import { ShieldCheck } from 'lucide-react';

const ShieldCard = () => {
    return (
        <div className='bg-green-950 p-3 border border-green-800 rounded-xl flex flex-col m-5'>
            <div className='text-[#0fff37] text-xl font-bold flex'>
                <ShieldCheck color='#0fff70' size={35} /> Stay ahead <br />
                of potential issues
            </div>
            <p className='text-gray-500'>Crisis shield monitors sentiment 24/7 and alerts before problems escalate</p>
        </div>
    )
}

export default ShieldCard