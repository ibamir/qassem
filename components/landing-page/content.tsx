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
                toast.success({
                    title: 'Room created',
                    description: 'Your room is ready. Invite others to join!',
                })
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
        <div className="mx-auto flex min-h-dvh w-full max-w-7xl items-start justify-center px-4 pb-8 pt-8 sm:px-6 sm:pt-10 lg:max-w-8/10 lg:pt-12">
            <div className="mx-auto grid w-full grid-cols-1 items-center gap-5 lg:grid-cols-2 lg:gap-10">

                {/* Form */}
                <div className="mx-auto flex w-full max-w-md min-w-0 flex-col gap-6">

                    {/* Create room */}
                    <div className="flex flex-col gap-5 rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
                        <div className="flex items-start gap-3">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                <Plus className="size-5" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <h2 className="text-base font-semibold tracking-tight">
                                    Create a room
                                </h2>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                    Start a group and invite others to split expenses.
                                </p>
                            </div>
                            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                                New
                            </span>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="room-title">Room name</Label>
                                <div className="relative">
                                    <ReceiptText className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="room-title"
                                        className="h-11 border-border/80 bg-background pl-10"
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
                                        className="h-11 border-border/80 bg-background pl-10"
                                        placeholder="Choose a unique room ID"
                                        onChange={(e) => setRoomId(e.target.value)}
                                        value={roomId}
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Others will use this ID to join your room.
                                </p>
                            </div>

                            <Button
                                className="h-11 w-full gap-2"
                                onClick={handleAddRoom}
                            >
                                Create room
                                <ArrowRight className="size-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Join room */}
                    <div className="flex flex-col gap-4 rounded-2xl border border-border/70 bg-muted/25 p-5 sm:p-6">
                        <div className="flex items-start gap-3">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-muted-foreground ring-1 ring-border/70">
                                <UsersRound className="size-5" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <h2 className="text-base font-semibold tracking-tight">
                                    Join a room
                                </h2>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                    Have an invitation? Enter the room ID to join.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label htmlFor="join-room-id">Room ID</Label>
                            <div className="relative">
                                <Link2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="join-room-id"
                                    className="h-11 border-border/80 bg-background pl-10"
                                    placeholder="Enter room ID"
                                    onChange={(e) => setJoinRoomId(e.target.value)}
                                    value={joinRoomId}
                                />
                            </div>
                        </div>

                        <Button
                            variant="outline"
                            className="h-11 w-full gap-2 bg-background"
                            onClick={handleAddUser}
                        >
                            Join room
                            <DoorOpen className="size-4" />
                        </Button>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 px-2">
                        {items.map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center gap-2 text-muted-foreground"
                            >
                                <item.icon className="size-3.5 shrink-0" />
                                <span className="text-xs font-medium">
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Illustration */}
                <div className="hidden w-fit items-center justify-center overflow-hidden rounded-2xl border border-primary/40 bg-card lg:flex">
                    <img
                        src={
                            theme === 'dark'
                                ? '/landing-page-image-dark.jpg'
                                : '/landing-page-image.jpg'
                        }
                        alt="Split expenses with your group"
                        className="h-180 w-full object-contain"
                    />
                </div>
            </div>
        </div>
    )

}
