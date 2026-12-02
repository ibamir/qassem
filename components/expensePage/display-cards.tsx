'use client'

import { ReceiptText, Trash2 } from 'lucide-react'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { ScrollArea } from '../ui/scroll-area'
import { deleteExpense } from '@/app/actions'
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/ui/empty'

type ExpenseProps = {
    roomId:            string
    amount:       number
    id:                string
    description:       string
}

export default function DisplayCards({ expenses }: { expenses: ExpenseProps[] }) {
    const totalExpenses = expenses.length

    return (
        <div className='w-full flex flex-1 min-h-0 flex-col justify-center gap-8'>
            <div className='flex items-center justify-between w-full px-4 shrink-0'>
                <span className='flex items-center justify-center gap-2'>
                    <h2 className='text-md font-semibold'>Add Expense</h2>
                    <Badge className='flex items-center justify-center gap-4 px-1.5'>
                        {totalExpenses}
                    </Badge>
                </span>
                <span className='text-sm text-muted-foreground'>Room log</span>
            </div>

            <ScrollArea className='flex-1 min-h-0'>
                {/* Empty state */}
                {totalExpenses === 0 && (
                    <div className='w-full flex-1 border border-dashed border-accent-foreground/30 rounded-lg'>
                        <Empty>
                            <EmptyHeader>
                                <EmptyMedia variant='icon'>
                                    <ReceiptText />
                                </EmptyMedia>
                                <EmptyTitle>No Expense Yet</EmptyTitle>
                                <EmptyDescription>
                                    You haven&apos;t added any expense yet. Get started by adding
                                    your first expense.
                                </EmptyDescription>
                            </EmptyHeader>
                        </Empty>
                    </div>
                    
                )}

                <div className='grid md:grid-cols-3 grid-cols gap-4 w-full p-1 pb-40'>
                    {expenses.map((e) => (
                        <Card className='flex flex-row items-center justify-between p-6 w-full shadow-md' key={e.id}>
                            <span className='flex items-center justify-center gap-4 px-2'>
                                <ReceiptText className='size-4' />
                                {e.description}
                            </span>
                            <span className='flex items-center justify-center gap-2'>
                                <p className='font-bold text-md tex-primary'>{e.amount.toString().replace('.', ',')}</p>
                                <Button
                                    variant='ghost'
                                    size='icon'
                                    onClick={() => deleteExpense(e.roomId, e.id)}
                                >
                                    <Trash2 className='size-4 text-destructive' />
                                </Button>
                            </span>
                        </Card>
                    ))}
                </div>
            </ScrollArea>
        </div>
    )
}