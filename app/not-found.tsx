import Image from 'next/image'
import React from 'react'
import Logo from '@/components/Logo'

const notFound = () => {
    return (
        <div className='w-full h-screen flex-center'>
            <Image
                src='/roadmap/image-2.png'
                alt='Not Found'
                width={500}
                height={500}
            />
            <div>
                <div className="group flex items-center gap-3 mb-5 rounded-[10px]">
                    <Logo square="h-8 w-8" dot="h-2 w-2" />
        
                    <span className="text-sm font-bold tracking-[0.2em] text-white">
                        INSIGHT<span className="text-[#0fff37]">STREAM</span>
                    </span>
                </div>
                <h1 className='text-2xl font-bold'>404 - Page Not Found</h1>
                <p className='text-gray-600 mt-4'>Sorry, the page you're looking for doesn't exist.</p>
                <a className='mt-6 inline-block px-6 py-3 border border-[#0fff37] text-white rounded-tr-3xl hover:bg-violet-500 transition-colors duration-300' href='/'>
                    Head Back to the Homepage
                </a>
            </div>
        </div>
    )
}

export default notFound