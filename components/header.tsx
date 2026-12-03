'use client'

import { ModeToggle } from './theme/theme-toggle'
import { Button } from './ui/button'
import { DoorOpen } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Suspense } from 'react'
import { LeaveButtonLoader } from './expensePage/loaders'
import LeaveRoomButton from './expensePage/leaveRoomButton'

export default function Header() {
    const { theme } = useTheme()


    return (
        <header className="flex w-full items-center justify-between px-4 py-3 sm:px-5">
            {/* Brand */}
            <div className="flex min-w-0 items-center gap-3">
                <img
                    src={theme === 'dark' ? '/dark.svg' : '/light.svg'}
                    alt="Qassem"
                    className="size-9"
                />

                <div className="flex flex-col">
                    <h1 className="text-base font-bold leading-tight tracking-tight">Qassem</h1>
                    <span className="text-[11px] text-muted-foreground">
                        Expenses, shared fairly.
                    </span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-2">
                <Suspense fallback={<LeaveButtonLoader />}>
                    <LeaveRoomButton />
                </Suspense>

                <div className="h-5 w-px bg-border" />

                <ModeToggle />
            </div>
        </header>
    )
}
