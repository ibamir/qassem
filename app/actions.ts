'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

// Add item to the database
export async function addExpense(roomId: string, description: string, amount: number) {
    if (!description.trim() || amount <= 0) return

    await prisma.expenses.create({
        data: {
            roomId,
            description: description.trim(),
            amount,
        },
    })

    revalidatePath(`/room/${roomId}`)
}

// delete item from the database
export async function deleteExpense(roomId: string, expenseId: string) {
    await prisma.expenses.delete({
        where: { id: expenseId },
    })

    revalidatePath(`/room/${roomId}`)
}

// Leave room
export async function leaveRoom(roomId: string) {
    const updated = await prisma.rooms.update({
        where: { id: roomId },
        data: { participantsCount: { decrement: 1 } },
    })

    if (updated.participantsCount <= 0) {
        await prisma.rooms.delete({ where: { id: roomId } })
    } else {
        revalidatePath(`/room/${roomId}`)
    }

    redirect('/')
}

// Get the room id
export async function getRoom(roomId: string) {
    return prisma.rooms.findUnique({
        where: { id: roomId },
    })
}

// Create room
export async function addRoom(id: string, title: string) {
    if (!title.trim() || !id.trim()) return

    await prisma.rooms.create({
        data: {
            id,
            title: title.trim(),
        },
    })

    redirect(`/room/${id}`)
}

// Add user to room
export async function addUser(roomId: string) {
    const cleanId = roomId.trim()
    if (!cleanId) return false

    try {
        await prisma.rooms.update({
            where: { id: cleanId },
            data: {
                participantsCount: { increment: 1 },
            },
        })
    } catch {
        return false
    }

    revalidatePath(`/room/${cleanId}`)
    redirect(`/room/${cleanId}`)
}
