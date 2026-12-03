'use client'

import { Skeleton } from '../ui/skeleton'

export function HeaderLoader() {
    return (
        <div className="flex w-full items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-2.5">
                <Skeleton className="size-8 shrink-0 rounded-lg" />
                <div className="flex flex-col gap-1.5">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-20" />
                </div>
            </div>

            <Skeleton className="h-10 w-24 shrink-0 rounded-lg" />
        </div>
    )
}

export function AddBoxDialogLoader() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-3 w-64 max-w-full" />
            </div>

            <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-10 w-full rounded-md" />
            </div>

            <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-10 w-full rounded-md" />
            </div>

            <div className="flex justify-end">
                <Skeleton className="h-10 w-32 rounded-md" />
            </div>
        </div>
    )
}

export function DisplayCardLoader() {
    return (
        <section className="flex w-full flex-col gap-4">
            {/* Section heading */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <Skeleton className="size-8 rounded-lg" />
                    <div className="flex flex-col gap-1.5">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-3 w-32" />
                    </div>
                    <Skeleton className="ml-1 h-5 w-7 rounded-full" />
                </div>

                <Skeleton className="h-10 w-36 rounded-lg" />
            </div>

            {/* Expense rows */}
            <div className="grid grid-cols-1 gap-x-8 lg:grid-cols-2">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between gap-3 border-b border-border/70 py-3.5"
                    >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                            <Skeleton className="size-1.5 shrink-0 rounded-full" />
                            <Skeleton className="h-4 w-28 max-w-full" />
                        </div>

                        <Skeleton className="h-4 w-20 shrink-0" />
                    </div>
                ))}
            </div>
        </section>
    )
}

export function LeaveButtonLoader() {
    return <Skeleton className="h-9 w-24 rounded-md" />
}
