'use client'

import { useEffect } from 'react'
import { joinRoom } from '@/app/actions'
import { getClientId } from '@/lib/client-id'

// Joins the room when the page opens, so someone who arrives through a shared link is counted.
// joinRoom is idempotent, so refreshes and React strict-mode double effects are harmless.
export function JoinOnMount({ roomId }: { roomId: string }) {
    useEffect(() => {
        joinRoom(roomId, getClientId()).catch(() => { })
    }, [roomId])

    return null
}