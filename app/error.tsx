'use client' // Error boundaries must be Client Components
 
import Logo from '@/components/Logo'
import Image from 'next/image'
import { useEffect } from 'react'
 
export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	useEffect(() => {
	    // Log the error to an error reporting service
	    console.error('>>>>>>', error.message);
	}, [error])
	
	return (
	    <div className='flex-center h-screen gap-5'>
			<Image
				src='/roadmap/image-2.png'
				alt='Error'
				width={500}
				height={500}
			/>
		    <div className='bg-[#002206] p-5 rounded-xl'>
				<div className='mb-6 flex items-center gap-2'>
					<div className="group flex items-center gap-3 rounded-[10px]">
                        <Logo square="h-8 w-8" dot="h-2 w-2" />
            
                        <span className="text-sm font-bold tracking-[0.2em] text-white">
                            INSIGHT<span className="text-[#0fff37]">STREAM</span>
                        </span>
                    </div>
				</div>
				<h2 className='text-2xl font-bold'>Something went wrong!</h2>
				<p className='text-red-600'>{error.message}</p>
		    	<button
		    	    onClick={
				        // Attempt to recover by trying to re-render the segment
				        () => reset()
		    	    }
					className='p-3 bg-gray-900 rounded-2xl mt-3'
		    	> Try again </button>
			</div>
		</div>
	)
}