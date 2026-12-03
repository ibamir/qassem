'use client'

import { Suspense, useState } from 'react'
import { Plus } from 'lucide-react'
import { addExpense } from '@/app/actions'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '../ui/dialog'
import { AddBoxDialogLoader } from './loaders'
import { toast } from '../ui/toast'

type AddBoxProps = {
    price: string
    setPrice: React.Dispatch<React.SetStateAction<string>>
    roomId: string | undefined
}

export default function AddBox({ price, setPrice, roomId }: AddBoxProps) {
    const [description, setDescription] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [open, setOpen] = useState(false)

    const handleAddExpense = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const numericPrice = Number(price)

        if (
            !roomId ||
            !description.trim() ||
            !price ||
            !Number.isFinite(numericPrice) ||
            numericPrice <= 0 ||
            isSubmitting
        ) return

        setIsSubmitting(true)

        try {
            const result = await addExpense(roomId, description.trim(), numericPrice)

            if (result.success) {
                toast.success({
                    title: 'Expense added',
                    description: 'Your expense was added successfully.',
                })

                setDescription('')
                setPrice('')
                setOpen(false)
            } else {
                toast.error({
                    title: 'Failed to add expense',
                    description: 'Something went wrong. Please try again.',
                })
            }
        } catch {
            toast.error({
                title: 'Failed to add expense',
                description: 'Something went wrong. Please try again.',
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="flex items-center justify-center gap-2">
                <Plus className="size-4" />
                Add expense
            </DialogTrigger>
            <Suspense fallback={<AddBoxDialogLoader />}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Add expense</DialogTitle>
                        <DialogDescription>
                            Record a new expense to split across everyone in this room.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleAddExpense} className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="expense-description">Description</Label>
                            <Input
                                id="expense-description"
                                placeholder="e.g. Pizza, Drinks"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="h-9"
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label htmlFor="expense-price">Amount</Label>
                            <div className="relative">
                                <Input
                                    id="expense-price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    placeholder="0.00"
                                    className="h-9 pr-14 font-semibold tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                    required
                                />
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground">
                                    TND
                                </span>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button
                                type="submit"
                                disabled={
                                    !roomId ||
                                    !description.trim() ||
                                    !price ||
                                    !Number.isFinite(Number(price)) ||
                                    Number(price) <= 0 ||
                                    isSubmitting
                                }
                                className="w-full h-9 sm:w-auto"
                            >
                                <Plus className="size-4" />
                                {isSubmitting ? 'Adding...' : 'Add expense'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Suspense>
        </Dialog>
    )
}
