'use client'

import { useCallback, useRef, useState } from 'react'
import { Button } from '../ui/button'
import { Check, Copy, Hash, UsersRound } from 'lucide-react'
import { Badge } from '../ui/badge'

type HeaderProps = {
    code: string
    onCopy?: () => void | Promise<void>
    roomTitle: string | undefined
    participantsCount: number
}

export default function Header({ 
    roomTitle,
    code,
    onCopy,
    participantsCount
}: HeaderProps) {
    const [copied, setCopied] = useState(false)
    const copyTimer = useRef<number | undefined>(undefined)
    const handleCopy = useCallback(async () => {
        if (onCopy) await onCopy()
        else await navigator.clipboard?.writeText(code)

        setCopied(true)
        if (copyTimer.current) window.clearTimeout(copyTimer.current)
        copyTimer.current = window.setTimeout(() => setCopied(false), 1600)
    }, [code, onCopy])

    return (
        <div className='w-full flex flex-col md:items-center justify-between gap-4'>
            <span className='w-full flex items-center gap-2 text-primary'>
                <Hash className='size-5'/>
                <h1 className='font-bold text-lg text-primary'>{roomTitle}</h1>
            </span>
            
            <div className='flex items-center justify-between w-full px-4 shrink-0'>
                <span className='flex items-center justify-center gap-4 py-3'>
                    <span className='flex items-center justify-center gap-2'>
                        <UsersRound className='size-4' />
                        <p>Participants</p>
                    </span>
                    <Badge className='flex items-center justify-center gap-4 px-1.5'>
                        {participantsCount}
                    </Badge>
                </span>
                <Button
                    variant='secondary'
                    onClick={handleCopy}
                    size='icon'
                >
                    {copied ? <Check className='size-4' /> : <Copy className='size-4' />}
                </Button>
            </div>
            </div>
            
    )
}