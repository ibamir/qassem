'use client'

import { ChartNoAxesCombined, ClipboardCheck, UsersRound, Wallet } from 'lucide-react'

type ResultProps = {
    total: number
    perPerson: number
}


export default function Result({ total, perPerson }: ResultProps) {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-semibold tracking-tight">
                        Financial overview
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Your shared expenses at a glance
                    </p>
                </div>

                <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <ChartNoAxesCombined className="size-4" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-border/70 bg-card p-4">
                    <span className="text-xs font-medium text-muted-foreground">
                        Total expenses
                    </span>

                    <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="text-2xl font-bold tracking-tight tabular-nums">
                            {total.toFixed(2)}
                        </span>
                        <span className="text-xs font-medium text-muted-foreground">
                            TND
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Wallet className="size-3.5" />
                        <span className="text-[11px]">Group total</span>
                    </div>
                </div>

                <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <span className="text-xs font-medium text-muted-foreground">
                        Per person
                    </span>

                    <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="text-2xl font-bold tracking-tight tabular-nums text-primary">
                            {perPerson.toFixed(2)}
                        </span>
                        <span className="text-xs font-medium text-muted-foreground">
                            TND
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-muted-foreground">
                        <UsersRound className="size-3.5" />
                        <span className="text-[11px]">Equal split</span>
                    </div>
                </div>
            </div>
        </div>
    )
}