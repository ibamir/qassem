'use client'

import { Card } from '../ui/card'
import { useState } from 'react'

type FooterProps = {
    total: number
    perPerson: number
    roomId: string
}

export default function Footer({ total, perPerson, roomId }: FooterProps) {
    const [ calculate, setCalculate ] = useState(false)

    return (
        <div className='w-full shrink-0 bg-transparent'>
            <Card className='shadow-md flex flex-row items-center justify-between p-4'>
                <span className='flex flex-col justify-center'>
                    <p className='text-xs font-semibold text-muted-foreground'>Total</p>
                    <h2 className='text-2xl font-bold text-primary'>{total} TND</h2>
                </span>

                <span className='flex flex-col justify-center'>
                    <p className='text-xs font-semibold text-muted-foreground'>Per person</p>
                    <h2 className='text-2xl font-bold text-primary'>{perPerson} TND</h2>
                </span>
            </Card>
        </div>
    )
}