'use client'

import { useParams, useRouter } from 'next/navigation'
import { DoorOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'
import { leaveRoom } from '@/app/actions'

export default function LeaveRoomButton() {
    const params = useParams<{ roomId?: string }>()
    const roomId = params?.roomId
    const router = useRouter()

    const handleLeaveRoom = async () => {
        if (!roomId) return

        try {
            const result = await leaveRoom(roomId)

            if (result.success) {
                localStorage.removeItem(`joined_${roomId}`)

                toast.success({
                    title: 'Room left',
                    description: 'You have successfully left the room.',
                })

                router.push('/')
            } else {
                toast.error({
                    title: 'Failed to leave room',
                    description: 'Something went wrong. Please try again.',
                })
            }
        } catch {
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
        >
            <DoorOpen className="size-4" />
            <span className="hidden sm:inline">Leave room</span>
        </Button>
    )
}