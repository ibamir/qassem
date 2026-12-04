'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

type ActionResult = {
    success: boolean
    roomId?: string
    reason?: 'not_found' | 'invalid_id' | 'taken'
}

// Room IDs end up in the URL, so they are restricted to URL-safe characters.
// The room ID is also the only access control, so it should not be trivially guessable.
const ROOM_ID_PATTERN = /^[a-z0-9-]+$/
const MIN_ROOM_ID_LENGTH = 6
const MAX_ROOM_ID_LENGTH = 32

// Rooms with no activity for this long are deleted (participants and expenses cascade).
const STALE_ROOM_DAYS = 30

function normalizeRoomId(raw: string) {
    return raw.trim().toLowerCase()
}

function isValidRoomId(id: string) {
    return (
        id.length >= MIN_ROOM_ID_LENGTH &&
        id.length <= MAX_ROOM_ID_LENGTH &&
        ROOM_ID_PATTERN.test(id)
    )
}

// Not exported on purpose: every export in a 'use server' file is a public endpoint.
async function cleanupStaleRooms() {
    const cutoff = new Date(Date.now() - STALE_ROOM_DAYS * 24 * 60 * 60 * 1000)

    try {
        await prisma.rooms.deleteMany({
            where: { lastActivityAt: { lt: cutoff } },
        })
    } catch (error) {
        console.error('Failed to clean up stale rooms:', error)
    }
}

// 01 - Get the room
export async function getRoom(roomId: string) {
    return prisma.rooms.findUnique({
        where: { id: roomId },
    })
}

// 02 - Create room (the creator joins as the first participant)
export async function addRoom(id: string, title: string, clientId: string): Promise<ActionResult> {
    const roomId = normalizeRoomId(id)
    const cleanTitle = title.trim()
    const cleanClientId = clientId.trim()

    if (!cleanTitle || !cleanClientId) {
        return { success: false }
    }

    if (!isValidRoomId(roomId)) {
        return { success: false, reason: 'invalid_id' }
    }

    try {
        await prisma.rooms.create({
            data: {
                id: roomId,
                title: cleanTitle,
                participants: { create: { clientId: cleanClientId } },
            },
        })

        await cleanupStaleRooms()

        revalidatePath(`/room/${roomId}`)
        return { success: true, roomId }
    } catch (error) {
        // P2002 = unique constraint violation, i.e. the room ID already exists
        if ((error as { code?: string }).code === 'P2002') {
            return { success: false, reason: 'taken' }
        }

        console.error('Failed to create room:', error)
        return { success: false }
    }
}

// 03 - Leave room (idempotent: leaving twice does nothing the second time)
export async function leaveRoom(roomId: string, clientId: string): Promise<ActionResult> {
    const cleanId = normalizeRoomId(roomId)
    const cleanClientId = clientId.trim()

    if (!cleanId || !cleanClientId) {
        return { success: false }
    }

    try {
        await prisma.participants.deleteMany({
            where: { roomId: cleanId, clientId: cleanClientId },
        })

        // Conditional delete: the room goes only if nobody is left in it
        const { count } = await prisma.rooms.deleteMany({
            where: { id: cleanId, participants: { none: {} } },
        })

        revalidatePath(count > 0 ? '/' : `/room/${cleanId}`)
        return { success: true }
    } catch (error) {
        console.error('Failed to leave room:', error)
        return { success: false }
    }
}

// 04 - Join room (idempotent: the same browser joining again is not counted twice)
export async function joinRoom(roomId: string, clientId: string): Promise<ActionResult> {
    const cleanId = normalizeRoomId(roomId)
    const cleanClientId = clientId.trim()

    if (!cleanId || !cleanClientId) {
        return { success: false }
    }

    try {
        const room = await prisma.rooms.findUnique({
            where: { id: cleanId },
            select: { id: true },
        })

        if (!room) {
            return { success: false, reason: 'not_found' }
        }

        await prisma.participants.upsert({
            where: { roomId_clientId: { roomId: cleanId, clientId: cleanClientId } },
            create: { roomId: cleanId, clientId: cleanClientId },
            update: {},
        })

        await prisma.rooms.updateMany({
            where: { id: cleanId },
            data: { lastActivityAt: new Date() },
        })

        revalidatePath(`/room/${cleanId}`)
        return { success: true, roomId: cleanId }
    } catch (error) {
        console.error('Failed to join room:', error)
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
        // One operation: creates the expense and marks the room as active
        await prisma.rooms.update({
            where: { id: roomId },
            data: {
                lastActivityAt: new Date(),
                expenses: {
                    create: { description: description.trim(), amount },
                },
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
// Scoped to the room: the room ID is the only access control, so an expense ID alone must not be enough.
export async function deleteExpense(roomId: string, expenseId: string): Promise<ActionResult> {
    try {
        const { count } = await prisma.expenses.deleteMany({
            where: { id: expenseId, roomId },
        })

        if (count === 0) {
            return { success: false, reason: 'not_found' }
        }

        await prisma.rooms.updateMany({
            where: { id: roomId },
            data: { lastActivityAt: new Date() },
        })

        revalidatePath(`/room/${roomId}`)
        return { success: true }
    } catch (error) {
        console.error('Failed to delete expense:', error)
        return { success: false }
    }
}
