import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import Content from '@/components/expensePage/content'
import Header from '@/components/header'
import { prisma } from '@/lib/prisma'
import { LiveRefresh } from '@/components/expensePage/live-refresh'
import { JoinOnMount } from '@/components/expensePage/join-on-mount'

export default function RoomPage({ params }: { params: Promise<{ roomId: string }> }) {
    return (
        <div className="flex min-h-dvh w-full flex-col gap-4 sm:gap-6 md:h-dvh md:min-h-0 md:overflow-hidden">
            <div className="mx-auto w-full max-w-7xl lg:max-w-8/10 shrink-0">
                <Header />
            </div>
            <div className="flex min-h-0 w-full flex-1 flex-col">
                <Suspense fallback={null}>
                    <RoomContent params={params} />
                </Suspense>
            </div>
            <LiveRefresh />
        </div>
    )
}

async function RoomContent({ params }: { params: Promise<{ roomId: string }> }) {
    const { roomId } = await params
    const room = await prisma.rooms.findUnique({
        where: { id: roomId },
        include: {
            expenses: true,
            _count: { select: { participants: true } },
        },
    })
    if (!room) notFound()

    return (
        <>
            <JoinOnMount roomId={room.id} />
            <Content room={room} />
        </>
    )
}