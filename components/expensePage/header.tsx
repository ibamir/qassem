'use client'

import { useCallback, useRef, useState } from 'react'
import { Button } from '../ui/button'
import { Check, Copy, Hash, UsersRound } from 'lucide-react'

type HeaderProps = {
    code: string
    onCopy?: () => void | Promise<void>
    roomTitle: string | undefined
    participantsCount: number
}

export default function Header({ roomTitle, code, onCopy, participantsCount }: HeaderProps) {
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

    return (
        <header className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Hash className="size-4" />
                </div>

                <div className="flex min-w-0 flex-col gap-0.5">
                    <h1 className="truncate text-sm font-semibold tracking-tight">{roomTitle}</h1>
                    <p className="text-xs text-muted-foreground">Current room</p>
                </div>
            </div>

            <div className="flex items-center justify-between gap-2">
                <div className="flex h-10 items-center gap-2 rounded-lg border border-border/70 px-3">
                    <UsersRound className="size-4 text-muted-foreground" />
                    <span className="text-sm font-medium tabular-nums">{participantsCount}</span>
                    <span className="text-xs text-muted-foreground">
                        {participantsCount === 1 ? 'person' : 'people'}
                    </span>
                </div>

                <Button
                    variant="outline"
                    size="sm"
                    className="h-9 gap-2 rounded-lg"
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
        </header>
    )
}
