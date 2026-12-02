'use client'

import { leaveRoom } from "@/app/actions"
import { ModeToggle } from "./theme/theme-toggle"
import { Button } from "./ui/button"
import { useParams } from "next/navigation"
import { DoorOpen } from "lucide-react"


export default function Header(){
    const params = useParams<{ roomId?: string }>();
    const roomId = params?.roomId;

    return (
        <div className='w-full flex items-center justify-between border rounded-2xl p-4 shadow-md'>
            <span className='w-full flex items-center gap-2 text-primary'>
                <h1 className='font-bold text-lg text-primary'>Split The Bill</h1>
            </span>
            <ModeToggle />
            {roomId && (
               <Button
                    variant='ghost'
                    className='grow border-none text-destructive hover:text-destructive cursor-pointer'
                    onClick={async () => {
                        localStorage.removeItem(`joined_${roomId}`)
                        await leaveRoom(roomId)
                    }}
                >
                    <DoorOpen className='size-4' />
                </Button> 
            )}
        </div>
    )
}