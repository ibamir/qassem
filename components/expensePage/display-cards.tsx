'use client'

import { ReceiptText, Trash2 } from 'lucide-react'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { ScrollArea } from '../ui/scroll-area'
import { deleteExpense } from '@/app/actions'
import { toast } from '../ui/toast'
import { useRouter } from 'next/navigation'

type ExpenseProps = {
    roomId: string
    amount: number
    id: string
    description: string
}

type DisplayCardsProps = {
    expenses: ExpenseProps[]
}

export default function DisplayCards({ expenses }: DisplayCardsProps) {
    const router = useRouter()
    const totalExpenses = expenses.length

    const handleDeleteExpense = async (roomId: string, expenseId: string) => {
        try {
            const result = await deleteExpense(roomId, expenseId)

            if (result.success) {
                toast.success({
                    title: 'Expense deleted',
                    description: 'Your expense was deleted successfully.',
                })
            } else if (result.reason === 'not_found') {
                toast.error({
                    title: 'Already deleted',
                    description: 'This expense was already deleted.',
                })
                router.refresh()
            } else {
                toast.error({
                    title: 'Failed to delete expense',
                    description: 'Something went wrong. Please try again.',
                })
            }

        } catch {
            toast.error({
                title: 'Failed to delete expense',
                description: 'Something went wrong. Please try again.',
            })
        }
    }

    return (
        <section className="flex min-h-0 w-full flex-1 flex-col gap-4">
            {/* Section header */}
            <div className="flex shrink-0 items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <ReceiptText className="size-4" />
                    </div>

                    <div className="flex min-w-0 flex-col gap-0.5">
                        <h2 className="text-sm font-semibold tracking-tight">Expenses</h2>
                        <p className="text-xs text-muted-foreground">Your room transactions</p>
                    </div>

                    <Badge variant="secondary" className="ml-1 tabular-nums">
                        {totalExpenses}
                    </Badge>
                </div>
            </div>

            {/* Expense list */}
            <ScrollArea className="min-h-0 flex-1">
                {totalExpenses === 0 ? (
                    <div className="flex min-h-64 w-full flex-col items-center justify-center border-y border-dashed border-border/70 px-6 py-10 text-center">
                        <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                            <ReceiptText className="size-5" />
                        </div>

                        <h3 className="text-sm font-semibold">No expenses yet</h3>

                        <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted-foreground">
                            Add your first expense to start tracking shared costs.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                        {expenses.map((expense) => (
                            <div
                                key={expense.id}
                                className="group flex min-w-0 items-center justify-between gap-3 border-b border-border/70 py-3.5"
                            >
                                <div className="flex min-w-0 flex-1 items-center gap-3">
                                    <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                                    <span className="truncate text-sm font-medium">
                                        {expense.description}
                                    </span>
                                </div>

                                <div className="flex shrink-0 items-center gap-1">
                                    <span className="whitespace-nowrap text-sm font-semibold tabular-nums tracking-tight">
                                        {expense.amount.toString().replace('.', ',')}
                                        <span className="ml-1 text-xs font-medium text-muted-foreground">
                                            TND
                                        </span>
                                    </span>

                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8 shrink-0 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                                        aria-label={`Delete ${expense.description}`}
                                        onClick={() =>
                                            handleDeleteExpense(expense.roomId, expense.id)
                                        }
                                    >
                                        <Trash2 className="size-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </ScrollArea>
        </section>
    )
}
