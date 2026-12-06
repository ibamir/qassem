'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '../ui/button'
import { Check, Copy, Hash, UsersRound } from 'lucide-react'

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
    participantsCount,
}: HeaderProps) {
    const [copied, setCopied] = useState(false)
    const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

    const handleCopy = useCallback(async () => {
        try {
            if (onCopy) {
                await onCopy()
            } else {
                await navigator.clipboard.writeText(code)
            }

            setCopied(true)

            if (copyTimer.current) clearTimeout(copyTimer.current)

            copyTimer.current = setTimeout(() => {
                setCopied(false)
            }, 1600)
        } catch (error) {
            console.error('Failed to copy room ID:', error)
        }
    }, [code, onCopy])

    useEffect(() => {
        return () => {
            if (copyTimer.current) clearTimeout(copyTimer.current)
        }
    }, [])

    return (
        <div className="flex flex-col gap-5 border-b border-border/70 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                    <Hash className="size-5" />
                </div>

                <div className="min-w-0">
                    <h1 className="truncate text-lg font-bold tracking-tight">
                        {roomTitle}
                    </h1>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        Your shared expense room
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <div className="flex h-10 items-center gap-2 rounded-xl border border-border/70 bg-card px-3">
                    <UsersRound className="size-4 text-muted-foreground" />
                    <span className="text-sm font-semibold tabular-nums">
                        {participantsCount}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        {participantsCount === 1 ? 'person' : 'people'}
                    </span>
                </div>

                <Button
                    variant="outline"
                    size="sm"
                    className="h-10 gap-2 rounded-xl"
                    onClick={handleCopy}
                >
                    {copied ? (
                        <Check className="size-4 text-green-600" />
                    ) : (
                        <Copy className="size-4" />
                    )}
                    {copied ? 'Copied!' : 'Copy ID'}
                </Button>
            </div>
        </div>
    )
}

