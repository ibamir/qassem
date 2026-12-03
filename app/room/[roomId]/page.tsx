import Content from '@/components/expensePage/content'
import Header from '@/components/header'
import { prisma } from '@/lib/prisma'

export default async function room() {
    'use cache'
    const room = await prisma.rooms.findFirst({
        include: { expenses: true },
    })

    return (
        <div className="flex min-h-dvh w-full flex-col gap-4 p-4 sm:gap-6 md:h-dvh md:min-h-0 md:overflow-hidden">
            {/* Global header */}
            <div className="mx-auto w-full shrink-0">
                <Header />
            </div>

            {/* Room dashboard */}
            <div className="flex min-h-0 w-full lg:p-12 flex-1 flex-col p-4">
                <Content room={room} />
            </div>
        </div>
    )
}
