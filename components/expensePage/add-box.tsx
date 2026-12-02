'use client'

import { PlusIcon, ReceiptText } from 'lucide-react'
import { Card, CardContent, CardHeader} from '../ui/card'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useState } from 'react'
import { addExpense } from '@/app/actions';
import { Label } from "../ui/label"

type CardProps = {
    price: string;
    setPrice: React.Dispatch<React.SetStateAction<string>>
    roomId: string | undefined
}

export default function AddBox({ 
    price, 
    setPrice,
    roomId

} : CardProps ) {
    const priceStep = 0.05
    const [description, setDescription] = useState('')

    const handleAddExpense = async (e: React.FormEvent) => {
        e.preventDefault()
        const numericPrice = Number(price)
        if (!roomId || !description.trim() || isNaN(numericPrice) || numericPrice <= 0) return

        const amountCents = numericPrice
        await addExpense(roomId, description, amountCents)

        setDescription('')
        setPrice('')
    }


    return (
        <div className='w-full'>
            <Card className='shadow-md'>
                <CardHeader className='flex items-center justify-between w-full'>
                    <span className='flex items-center justify-center gap-2'>
                        <ReceiptText className='size-4' />
                        <h2 className='text-md font-semibold'>Add Expense</h2>
                    </span>
                    <span className='text-sm text-muted-foreground'>Instant Split</span>
                </CardHeader>
                <CardContent className='flex flex-col justify-center gap-4'>
                    <div className='flex flex-col gap-1.5 justify-center'>
                        <Label >Item title</Label>
                        <Input
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder='Item title'
                            value={description}
                            className='h-9'
                        />
                    </div>
                    <div className='flex flex-col gap-1.5 justify-center'>
                        <Label >Item price</Label>
                        <div className='flex justify-center gap-4 w-full'>
                            <Input
                                type='number'
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className='[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none h-9'
                                placeholder='0.00'
                            />
                            <Button
                                onClick={handleAddExpense}
                                className='cursor-pointer h-9'
                            >
                                <PlusIcon className='size-4' />
                                Add
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}