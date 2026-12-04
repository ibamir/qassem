'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { DoorOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'
import { leaveRoom } from '@/app/actions'
import { getClientId } from '@/lib/client-id'

export default function LeaveRoomButton() {
    const params = useParams<{ roomId?: string }>()
    const roomId = params?.roomId
    const router = useRouter()
    const [pending, setPending] = useState(false)

    const handleLeaveRoom = async () => {
        if (!roomId || pending) return

        setPending(true)

        try {
            const result = await leaveRoom(roomId, getClientId())

            if (result.success) {
                toast.success({
                    title: 'Room left',
                    description: 'You have successfully left the room.',
                })

                // Stay disabled until the navigation finishes
                router.push('/')
            } else {
                setPending(false)
                toast.error({
                    title: 'Failed to leave room',
                    description: 'Something went wrong. Please try again.',
                })
            }
        } catch {
            setPending(false)
            toast.error({
                title: 'Failed to leave room',
                description: 'Something went wrong. Please try again.',
            })
        }
    }

    if (!roomId) return null

    return (
        <Button
            variant="destructive"
            size="sm"
            className="gap-2 border-destructive/50 h-9"
            onClick={handleLeaveRoom}
            disabled={pending}
        >
            <DoorOpen className="size-4" />
            <span className="hidden sm:inline">Leave room</span>
        </Button>
    )
}