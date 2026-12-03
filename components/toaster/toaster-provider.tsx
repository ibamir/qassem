'use client'

import { Toaster } from '@/components/ui/toast'
import { SoundProvider } from '@/lib/sound'
import {
    cuelumeSound,
    setSoundTheme,
    setSoundVolume,
} from '@/lib/sound-cuelume'
import { SoundUnlock } from './sound-unlock'

setSoundTheme('default')
setSoundVolume(0.7)

export function ToasterProvider({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <SoundProvider player={cuelumeSound} enabled>
            {children}
            <SoundUnlock />
            <Toaster position="bottom-right" />
        </SoundProvider>
    )
}