import { ChunkType } from '@/types'
import React from 'react'

const VaultStats = ({ documents, tokens, last }: { documents: number, tokens: number, last: string }) => {
    return (
        <div className='grid grid-cols-3 gap-4'>
            <div className='rounded-xl border p-4'>
                <p className='text-muted-foreground text-sm'>Document</p>
                <p className='font-bold text-2xl'>{documents}</p>
            </div>
            <div className='rounded-xl border p-4'>
                <p className='text-muted-foreground text-sm'>Tokens Indexed</p>
                <p className='font-bold text-2xl'>{tokens}</p>
            </div>
            <div className='rounded-xl border p-4'>
                <p className='text-muted-foreground text-sm'>Tokens Indexed</p>
                <p className='font-bold text-2xl'>{last}</p>
            </div>
        </div>
    )
}

export default VaultStats