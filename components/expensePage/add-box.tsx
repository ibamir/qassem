'use client'

import { Suspense, useState } from 'react'
import { ArrowRight, Plus, ReceiptText } from 'lucide-react'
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

    const numericPrice = Number(price)

    const isValid =
        !!roomId &&
        !!description.trim() &&
        !!price &&
        Number.isFinite(numericPrice) &&
        numericPrice > 0

    const handleAddExpense = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!isValid || isSubmitting || !roomId) return

        setIsSubmitting(true)

        try {
            const result = await addExpense(
                roomId,
                description.trim(),
                numericPrice
            )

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
            {/* Add expense action */}
            <div className="flex flex-col gap-3 rounded-xl border border-border/70 bg-card p-4 sm:p-5">
                <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Plus className="size-4" />
                    </div>

                    <div className="min-w-0">
                        <h3 className="text-sm font-semibold tracking-tight">
                            Add an expense
                        </h3>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Record a shared purchase or payment.
                        </p>
                    </div>
                </div>

                <DialogTrigger 
                    className="h-10 w-full flex items-center justify-between rounded-lg px-4 gap-4" 
                    disabled={!roomId}
                >
                        <span className="flex items-center gap-2">
                            <Plus className="size-4" />
                            Add expense
                        </span>
                        <ArrowRight className="size-4 opacity-70" />
                </DialogTrigger>
            </div>

            {/* Dialog */}
            <Suspense fallback={<AddBoxDialogLoader />}>
                <DialogContent className="gap-6 sm:max-w-md">
                    <DialogHeader>
                        <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <ReceiptText className="size-5" />
                        </div>

                        <DialogTitle className="text-lg">
                            Add an expense
                        </DialogTitle>

                        <DialogDescription>
                            Record a new expense to split across everyone in this room.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleAddExpense} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="expense-description">
                                Description
                            </Label>

                            <Input
                                id="expense-description"
                                placeholder="e.g. Pizza, Groceries, Drinks"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="h-10"
                                required
                                autoFocus
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label htmlFor="expense-price">
                                Amount
                            </Label>

                            <div className="relative">
                                <Input
                                    id="expense-price"
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    inputMode="decimal"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    placeholder="0.00"
                                    className="h-10 pr-14 font-semibold tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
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
                                disabled={!isValid || isSubmitting}
                                className="h-10 w-full gap-2 sm:w-auto"
                            >
                                {isSubmitting ? (
                                    'Adding...'
                                ) : (
                                    <>
                                        <Plus className="size-4" />
                                        Add expense
                                    </>
                                )}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Suspense>
        </Dialog>
    )
}