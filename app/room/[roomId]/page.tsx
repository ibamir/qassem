import Content from '@/components/expensePage/content';
import { HeaderLoader } from '@/components/expensePage/loaders';
import Header from '@/components/header';
import { prisma } from '@/lib/prisma';
import { Suspense } from 'react';


export default async function room() {
    'use cache'
    const room = await prisma.rooms.findFirst({
        include: { expenses: true },
    })

    return (
        <div className='w-full h-dvh p-6 flex flex-col gap-4'>
            <Suspense fallback={<HeaderLoader />}>
                <Header />
            </Suspense>  
            <Content room={room}/>
        </div>
    )
}