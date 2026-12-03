'use client'

import { ClipboardCheck, UsersRound } from 'lucide-react'

type ResultProps = {
    total: number
    perPerson: number
    roomId: string
}

export default function Result({ total, perPerson }: ResultProps) {
    return (
        <section className="flex w-full flex-col gap-4">
            <div className="flex items-center gap-2.5">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <ClipboardCheck className="size-4" />
                </div>

                <div className="flex flex-col gap-0.5">
                    <h2 className="text-sm font-semibold tracking-tight">Room summary</h2>
                    <p className="text-xs text-muted-foreground">Overview of shared costs</p>
                </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-border border-y border-border/70">
                <div className="flex min-w-0 flex-col gap-3 py-4 pr-3 sm:py-5 sm:pr-5">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <ClipboardCheck className="size-4 shrink-0" />
                        <span className="text-xs font-medium">Total expenses</span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
                            {total}
                        </span>
                        <span className="text-xs font-medium text-muted-foreground">TND</span>
                    </div>
                </div>

                <div className="flex min-w-0 flex-col gap-3 py-4 pl-3 sm:py-5 sm:pl-5">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <UsersRound className="size-4 shrink-0" />
                        <span className="text-xs font-medium">Per person</span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="text-2xl font-bold tracking-tight text-primary tabular-nums sm:text-3xl">
                            {perPerson}
                        </span>
                        <span className="text-xs font-medium text-muted-foreground">TND</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
