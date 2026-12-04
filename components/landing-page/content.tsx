'use client'

import {
    ArrowRight,
    Bolt,
    DoorOpen,
    Link2,
    ReceiptText,
    Unlock,
    UsersRound,
    Key,
    Plus,
} from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { addRoom, joinRoom } from '@/app/actions'
import { useState } from 'react'
import { useTheme } from 'next-themes'
import { useRouter } from 'next/navigation'
import { toast } from '../ui/toast'
import { getClientId } from '@/lib/client-id'

const items = [
    { label: 'Instant setup', icon: Bolt },
    { label: 'No account needed', icon: Unlock },
    { label: 'Real-time sync', icon: UsersRound },
]

export default function Content() {
    const [roomId, setRoomId] = useState('')
    const [roomTitle, setRoomTitle] = useState('')

    const router = useRouter()

    const handleAddRoom = async (e: React.FormEvent) => {
        e.preventDefault()

        const cleanId = roomId.trim()
        const cleanTitle = roomTitle.trim()

        if (!cleanId || !cleanTitle) return

        try {
            const result = await addRoom(cleanId, cleanTitle, getClientId())

            if (result.success && result.roomId) {
                // existing success toast and resets
                router.push(`/room/${result.roomId}`)   // use the normalized ID, not cleanId
            } else {
                toast.error({
                    title: 'Failed to create room',
                    description:
                        result.reason === 'taken'
                            ? 'This room ID is already taken. Try another one.'
                            : result.reason === 'invalid_id'
                                ? 'Use 6 to 32 characters: lowercase letters, numbers, or hyphens.'
                                : 'Something went wrong. Please try again.',
                })
            }
        } catch {
            toast.error({
                title: 'Failed to create room',
                description: 'Something went wrong. Please try again.',
            })
        }
    }

    const [joinRoomId, setJoinRoomId] = useState('')

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault()

        const cleanId = joinRoomId.trim()
        if (!cleanId) return

        try {
            const result = await joinRoom(cleanId, getClientId())

            if (result.success && result.roomId) {
                toast.success({
                    title: 'Room joined',
                    description: 'You have successfully joined the room.',
                })

                router.push(`/room/${result.roomId}`)
            } else {
                toast.error({
                    title: 'Failed to join room',
                    description:
                        result.reason === 'not_found'
                            ? 'Room not found. Check the room ID and try again.'
                            : 'Something went wrong. Please try again.',
                })
            }
        } catch {
            toast.error({
                title: 'Failed to join room',
                description: 'Something went wrong. Please try again.',
            })
        }
    }


    const { theme } = useTheme()

    return (
        <div className="mx-auto flex min-h-dvh w-full max-w-7xl items-center justify-center px-4 py-6 sm:px-6 md:min-h-0 md:h-full">
            <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-10">
                {/* Form + Features */}
                <div className="flex min-w-0 flex-col items-center gap-5">
                    {/* Form */}
                    <div className="flex h-180 w-full max-w-md flex-col justify-center gap-6">
                        {/* Create room */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-start gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Plus className="size-5" />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <h2 className="text-base font-semibold tracking-tight">
                                        Create a room
                                    </h2>
                                    <p className="text-sm text-muted-foreground">
                                        Start a new group and invite others to split expenses.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="room-title">Room name</Label>
                                    <div className="relative">
                                        <ReceiptText className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            id="room-title"
                                            className="h-11 pl-10"
                                            placeholder="e.g. Friday Dinner"
                                            onChange={(e) => setRoomTitle(e.target.value)}
                                            value={roomTitle}
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="room-id">Room ID</Label>
                                    <div className="relative">
                                        <Key className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            id="room-id"
                                            className="h-11 pl-10"
                                            placeholder="Choose a unique room ID"
                                            onChange={(e) => setRoomId(e.target.value)}
                                            value={roomId}
                                        />
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        Share this ID with others so they can join.
                                    </p>
                                </div>

                                <Button className="h-11 w-full gap-2" onClick={handleAddRoom}>
                                    Create room
                                    <ArrowRight className="size-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="relative flex items-center">
                            <div className="h-px flex-1 bg-border" />
                            <span className="px-3 text-xs font-medium text-muted-foreground">
                                OR
                            </span>
                            <div className="h-px flex-1 bg-border" />
                        </div>

                        {/* Join room */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-start gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                                    <UsersRound className="size-5" />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <h2 className="text-base font-semibold tracking-tight">
                                        Join a room
                                    </h2>
                                    <p className="text-sm text-muted-foreground">
                                        Already have a room ID? Join your group.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <Label htmlFor="join-room-id">Room ID</Label>
                                <div className="relative">
                                    <Link2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="join-room-id"
                                        className="h-11 pl-10"
                                        placeholder="Enter room ID"
                                        onChange={(e) => setJoinRoomId(e.target.value)}
                                        value={joinRoomId}
                                    />
                                </div>
                            </div>

                            <Button
                                variant="outline"
                                className="h-11 w-full gap-2"
                                onClick={handleAddUser}
                            >
                                Join room
                                <DoorOpen className="size-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-3">
                        {items.map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center gap-2 text-muted-foreground"
                            >
                                <item.icon className="size-3.5 shrink-0" />
                                <span className="text-xs font-medium">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Illustration */}
                <div className="h-fit w-fit min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-primary lg:block hidden">
                    <img
                        src={
                            theme === 'dark'
                                ? '/landing-page-image-dark.jpg'
                                : '/landing-page-image.jpg'
                        }
                        alt="Split expenses with your group"
                        className="h-180 w-full rounded-2xl object-contain"
                    />
                </div>
            </div>
        </div>
    )
}
