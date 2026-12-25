import React from 'react'
import { ShieldCheck } from 'lucide-react';

const CrisisShieldHeader = () => {
    return (
        <div className='flex max-lg:flex-col m-5'>
            <div className='max-lg:flex-center'>
                <ShieldCheck size={40} color='#0fff73' />
                <h1 className='text-3xl font-bold block md:hidden'>Crisis Shield</h1>
            </div>
            <div className='flex flex-col'>
                <h1 className='text-3xl font-bold hidden md:block'>Crisis Shield</h1>
                <p className='text-gray-300  mb-2 max-lg:text-center'>Real-time monitoring of brand reputation by tracking Alerts, Triggers, and Risk.<br />Detect negative sentiment spikes before they escalate.</p>
            </div>
        </div>
    )
}

export default CrisisShieldHeader