'use client'

import Header from './header'
import type { Rooms, Expenses } from '@/app/generated/prisma/client'
import { Suspense, useState } from 'react'
import { AddBoxLoader, DisplayCardLoader, FooterLoader, HeaderLoader } from './loaders'
import AddBox from './add-box'
import DisplayCards from './display-cards'
import Footer from './footer.'

type RoomWithExpenses = Rooms & { expenses: Expenses[] }


export default function Content({ room }: { room: RoomWithExpenses | null }) {
    const [price, setPrice] = useState('')

    // 1. Sum all expense cents and convert to TND
    const totalCents = (room?.expenses ?? []).reduce(
        (sum, item) => sum + item.amount,
        0
    );
    const total = Number(totalCents.toFixed(2))

    // 2. Divide by participantsCount (guard against 0 to avoid NaN/Infinity)
    const count = room?.participantsCount ?? 0
    const perPerson = count > 0 ? Number((total / count).toFixed(2)) : 0

    return (
        <div className='w-full h-full lg:max-w-8/9 mx-auto flex flex-col gap-6'>
            {/* Header */}
            <div className='shrink-0'>
                <Suspense fallback={<HeaderLoader />}>
                    <Header
                        roomTitle={room?.title}
                        code={room?.id || ''}
                        participantsCount={room?.participantsCount || 0}
                    />
                </Suspense>
            </div>

            {/* Body */}
            <div className='flex-1 min-h-0 grid grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-6 lg:grid-cols-[28rem_minmax(0,1fr)]'>
                {/* Add box */}
                <div className='col-start-1 row-start-1 min-w-0'>
                    <Suspense fallback={<AddBoxLoader />}>
                        <AddBox 
                            price={price} 
                            setPrice={setPrice} 
                            roomId={room?.id} 
                        />
                    </Suspense>
                </div>

                {/* List */}
                <div className='col-start-1 row-start-2 min-h-0 min-w-0 flex flex-col lg:col-start-2 lg:row-start-1 lg:row-span-2'>
                    <Suspense fallback={<DisplayCardLoader />}>
                        <DisplayCards 
                            expenses={room?.expenses ?? []} 
                        />
                    </Suspense>
                </div>

                {/* Footer: overlays the bottom of the list on mobile */}
                <div className='col-start-1 row-start-2 self-end z-10 min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start'>
                    <Suspense fallback={<FooterLoader />}>
                        <Footer 
                            total={total} 
                            perPerson={perPerson}
                            roomId={room?.id || ''}
                        />
                    </Suspense>
                </div>
            </div>
        </div>
    )
}