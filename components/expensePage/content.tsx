'use client'

import Header from './header'
import type { Rooms, Expenses } from '@/app/generated/prisma/client'
import { Suspense, useState } from 'react'
import { DisplayCardLoader, HeaderLoader } from './loaders'
import AddBox from './add-box'
import DisplayCards from './display-cards'
import Result from './result'

type RoomWithExpenses = Rooms & {
    expenses: Expenses[]
    _count: { participants: number }
}


export default function Content({ room }: { room: RoomWithExpenses | null }) {
    const [price, setPrice] = useState('')

    const rawTotal = (room?.expenses ?? []).reduce(
        (sum, item) => sum + item.amount,
        0
    )
    const total = Number(rawTotal.toFixed(2))

    const count = room?._count.participants ?? 0
    const perPerson =
        count > 0
            ? Math.ceil((total / count) * 100) / 100
            : 0

    return (
        <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col gap-8 px-6 py-6 sm:px-6 lg:max-w-8/10 lg:py-8">
            <Suspense fallback={<HeaderLoader />}>
                <Header
                    roomTitle={room?.title}
                    code={room?.id || ''}
                    participantsCount={count}
                />
            </Suspense>

            <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.6fr)] lg:gap-8">
                {/* Left workspace */}
                <div className="flex min-w-0 flex-col gap-6">
                    <Result
                        total={total}
                        perPerson={perPerson}
                    />

                    <AddBox
                        price={price}
                        setPrice={setPrice}
                        roomId={room?.id}
                    />
                </div>

                {/* Expense workspace */}
                <div className="flex min-h-[420px] min-w-0 flex-col overflow-hidden rounded-2xl border border-border/70 bg-card">
                    <Suspense fallback={<DisplayCardLoader />}>
                        <DisplayCards
                            expenses={room?.expenses ?? []}
                        />
                    </Suspense>
                </div>
            </div>
        </div>
    )
}
