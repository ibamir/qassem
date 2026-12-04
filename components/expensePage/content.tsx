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

    // 1. Sum all expense amounts (TND)
    const rawTotal = (room?.expenses ?? []).reduce((sum, item) => sum + item.amount, 0)
    const total = Number(rawTotal.toFixed(2))

    // 2. Divide by the number of participants (guard against 0 to avoid NaN/Infinity).
    const count = room?._count.participants ?? 0
    const perPerson =
        count > 0 ? Math.ceil(Number(((total / count) * 100).toFixed(6))) / 100 : 0

    return (
        <div className="mx-auto flex min-h-full w-full  flex-col gap-8">
            {/* Header */}
            <Suspense fallback={<HeaderLoader />}>
                <Header
                    roomTitle={room?.title}
                    code={room?.id || ''}
                    participantsCount={room?._count.participants ?? 0}
                />
            </Suspense>

            {/* Dashboard */}
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 lg:grid-cols-[minmax(260px,0.75fr)_minmax(0,1.75fr)] lg:gap-12">
                {/* Summary */}
                <div className="flex flex-col gap-6">
                    <Result 
                        total={total} 
                        perPerson={perPerson} 
                        roomId={room?.id || ''} 
                    />

                    <AddBox 
                        price={price} 
                        setPrice={setPrice} 
                        roomId={room?.id} 
                    />
                </div>

                {/* Expenses */}
                <div className="flex min-h-0 flex-col border-t border-border/70 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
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