'use client'

import { useEffect } from 'react'
import { unlockSound } from '@/lib/sound-cuelume'

export function SoundUnlock() {
    useEffect(() => {
        const unlock = () => {
            unlockSound()

            window.removeEventListener('pointerdown', unlock)
            window.removeEventListener('keydown', unlock)
        }

        window.addEventListener('pointerdown', unlock)
        window.addEventListener('keydown', unlock)

        return () => {
            window.removeEventListener('pointerdown', unlock)
            window.removeEventListener('keydown', unlock)
        }
    }, [])

    return null
}