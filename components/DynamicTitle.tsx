'use client'

import { useEffect } from 'react'
import { useParams } from 'next/navigation'
import { getRoom } from '@/app/actions'

export function DynamicTitle() {
    const params = useParams<{ roomId?: string }>()
    const roomId = params?.roomId

    useEffect(() => {
        if (!roomId) {
            document.title = 'Qassem'
            return
        }

        getRoom(roomId).then((room) => {
            document.title = room?.title ? `Qassem | ${room.title}` : 'Qassem'
        })
    }, [roomId])

    return null
}
