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
        <div className="flex min-h-0 flex-1 flex-col">
            {/* Heading */}
            <div className="flex shrink-0 items-center justify-between border-b border-border/70 p-4 sm:p-5">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <ReceiptText className="size-5" />
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold tracking-tight">
                            Expenses
                        </h2>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Manage your shared transactions
                        </p>
                    </div>
                </div>

                <Badge variant="secondary" className="rounded-full px-3 tabular-nums">
                    {totalExpenses} {totalExpenses === 1 ? 'expense' : 'expenses'}
                </Badge>
            </div>

            {/* Transactions */}
            <ScrollArea className="min-h-0 flex-1">
                {totalExpenses === 0 ? (
                    <div className="flex min-h-80 flex-col items-center justify-center px-6 py-12 text-center">
                        <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                            <ReceiptText className="size-6" />
                        </div>

                        <h3 className="text-sm font-semibold">
                            No expenses yet
                        </h3>

                        <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
                            Your group's transactions will appear here.
                            Add an expense to start tracking shared costs.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-border/60 px-4 sm:px-6">
                        {expenses.map((expense) => (
                            <div
                                key={expense.id}
                                className="group flex min-w-0 items-center justify-between gap-4 py-4"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
                                        <ReceiptText className="size-4 text-muted-foreground" />
                                    </div>

                                    <span className="truncate text-sm font-medium">
                                        {expense.description}
                                    </span>
                                </div>

                                <div className="flex shrink-0 items-center gap-3">
                                    <span className="whitespace-nowrap text-sm font-semibold tabular-nums">
                                        {expense.amount.toFixed(2)}
                                        <span className="ml-1 text-xs font-medium text-muted-foreground">
                                            TND
                                        </span>
                                    </span>

                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                                        aria-label={`Delete ${expense.description}`}
                                        onClick={() =>
                                            handleDeleteExpense(
                                                expense.roomId,
                                                expense.id
                                            )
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

            {totalExpenses > 0 && (
                <div className="flex shrink-0 items-center justify-between border-t border-border/70 bg-muted/20 px-5 py-3 sm:px-6">
                    <span className="text-xs text-muted-foreground">
                        {totalExpenses} recorded {totalExpenses === 1 ? 'transaction' : 'transactions'}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                        All amounts in TND
                    </span>
                </div>
            )}
        </div>
    )
}