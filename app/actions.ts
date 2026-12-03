'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

type ActionResult = {
    success: boolean
    roomId?: string
    reason?: 'not_found'
}

// 01 - Get the room
export async function getRoom(roomId: string) {
    return prisma.rooms.findUnique({
        where: { id: roomId },
    })
}

// 02 - Create room
export async function addRoom(id: string, title: string): Promise<ActionResult> {
    if (!title.trim() || !id.trim()) {
        return { success: false }
    }

    try {
        await prisma.rooms.create({
            data: {
                id,
                title: title.trim(),
            },
        })

        revalidatePath(`/room/${id}`)
        return { success: true, roomId: id }
    } catch (error) {
        console.error('Failed to create room:', error)
        return { success: false }
    }
}

// 03 - Leave room
export async function leaveRoom(roomId: string): Promise<ActionResult> {
    try {
        const updated = await prisma.rooms.update({
            where: { id: roomId },
            data: {
                participantsCount: { decrement: 1 },
            },
        })

        if (updated.participantsCount <= 0) {
            await prisma.rooms.deleteMany({
                where: { id: roomId, participantsCount: { lte: 0 } },
            })
            revalidatePath('/')
        } else {
            revalidatePath(`/room/${roomId}`)
        }

        return { success: true }
    } catch (error) {
        console.error('Failed to leave room:', error)
        return { success: false }
    }
}

// 04 - Add user to room
export async function addUser(roomId: string): Promise<ActionResult> {
    const cleanId = roomId.trim()

    if (!cleanId) {
        return { success: false }
    }

    try {
        await prisma.rooms.update({
            where: { id: cleanId },
            data: {
                participantsCount: { increment: 1 },
            },
        })

        revalidatePath(`/room/${cleanId}`)
        return { success: true, roomId: cleanId }
    } catch (error) {
        console.error('Failed to add user:', error)
        return { success: false }
    }
}

// 05 - Add item to the database
export async function addExpense(
    roomId: string,
    description: string,
    amount: number,
): Promise<ActionResult> {
    if (!description.trim() || !Number.isFinite(amount) || amount <= 0) {
        return { success: false }
    }

    try {
        await prisma.expenses.create({
            data: {
                roomId,
                description: description.trim(),
                amount,
            },
        })

        revalidatePath(`/room/${roomId}`)
        return { success: true }
    } catch (error) {
        console.error('Failed to add expense:', error)
        return { success: false }
    }
}

// 06 - Delete item from the database
export async function deleteExpense(roomId: string, expenseId: string): Promise<ActionResult> {
    try {
        const { count } = await prisma.expenses.deleteMany({
            where: { id: expenseId, roomId },
        })

        revalidatePath(`/room/${roomId}`)

        if (count === 0) return { success: false, reason: 'not_found' }
        return { success: true }
    } catch (error) {
        console.error('Failed to delete expense:', error)
        return { success: false }
    }
}
