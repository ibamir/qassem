'use client'

import { ArrowRight, Bolt, DoorOpen, Link2, ReceiptText, Unlock, UsersRound, Key } from "lucide-react"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { addRoom, addUser } from "@/app/actions"
import { useState } from "react"

const items = [
    { label: 'Instant setup', icon: Bolt },
    { label: 'No account needed', icon: Unlock },
    { label: 'Real-time sync', icon: UsersRound }
]

export default function Content() {
    const [ roomId, setRoomId ] = useState('')
    const [roomTitle, setRoomTitle] = useState('')

    const handleAddRoom = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!roomId || !roomTitle.trim() ) return

        await addRoom(roomId, roomTitle)

        setRoomTitle('')
        setRoomId('')
    }

    const [joinRoomId, setJoinRoomId] = useState('')

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault()
        const cleanId = joinRoomId.trim()
        if (!cleanId) return

        await addUser(cleanId)
    }


    return (
        <div className='w-full h-full flex flex-col items-center justify-center gap-4'>
            <Card className='w-full max-w-sm shadow-md'>
                <CardContent className='flex flex-col items-center justify-between gap-4 w-full'>
                    <div className='flex flex-col gap-1.5 justify-center items-start w-full'>
                        <h2 className='text-lg font-bold pb-4'>Create room</h2>
                        <Label>Room title</Label>
                        <span className='relative w-full pb-2'>
                            <ReceiptText className='size-4 absolute left-2 top-2' />
                            <Input
                                className='w-full pl-8 h-9'
                                placeholder='Enter room name (e.g., Friday Dinner)'
                                onChange={(e) => setRoomTitle(e.target.value)}
                                value={roomTitle}
                            />
                        </span>
                        <Label>Room id</Label>
                        <span className='relative w-full pb-2'>
                            <Key className='size-4 absolute left-2 top-2' />
                            <Input
                                className='w-full pl-8 h-9'
                                placeholder='Enter room id (e.g., Friday-Dinner)'
                                onChange={(e) => setRoomId(e.target.value)}
                                value={roomId}
                            />
                        </span>
                        <Button
                            className='w-full h-9 cursor-pointer'
                            onClick={handleAddRoom}
                        >
                            Create room
                            <ArrowRight className='size-4'/>
                        </Button>
                    </div>

                    <div className="flex items-center gap-4 w-full my-2">
                        <hr className="flex-1 border-t border-neutral-300" />
                        <span className="text-xs font-medium uppercase text-muted-foreground">
                            OR
                        </span>
                        <hr className="flex-1 border-t border-neutral-300" />
                    </div>


                    <div className='flex flex-col gap-1.5 justify-center items-start w-full'>
                        <h2 className='text-lg font-bold pb-4'>Join room</h2>
                        <Label>Room id</Label>
                        <span className='relative w-full pb-2'>
                            <Link2 className='size-4 absolute left-2 top-2.5' />
                            <Input
                                className='w-full pl-8 h-9'
                                placeholder='Paste room id'
                                onChange={(e) => setJoinRoomId(e.target.value)}
                                value={joinRoomId}
                            />
                        </span>
                        <Button
                            variant='secondary'
                            className='w-full h-9 cursor-pointer'
                            onClick={handleAddUser}
                        >
                            Join room
                            <DoorOpen className='size-4' />
                        </Button>
                    </div>
                </CardContent>
            </Card>
            <div className='flex items-center justify-center gap-4 w-full max-w-sm'>
                {items.map((i) => (
                    <div 
                        className='flex md:flex-row flex-wrap items-center justify-center gap-2'
                        key={i.label}
                    >
                        <i.icon className='size-4'/>
                        <span className='text-xs'>{i.label}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}