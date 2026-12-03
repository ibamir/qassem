import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme/theme-provider'
import { FaviconSwitcher } from '@/components/theme/favicon-switcher'
import { DynamicTitle } from '@/components/DynamicTitle'
import { Suspense } from 'react'
import { ToasterProvider } from '@/components/toaster/toaster-provider'

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
})

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
})

export const metadata: Metadata = {
    metadataBase: new URL('https://useqassem.vercel.app/'),
    description:
        'Split expenses in TND with friends in seconds. No sign-up required, auto-deletes when everyone leaves.',
    openGraph: {
        title: 'Qassem | Instant Bill Splitter',
        description:
            'Split expenses in TND with friends in seconds. No sign-up required, auto-deletes when everyone leaves.',
        url: '/',
        siteName: 'Qassem',
        type: 'website',
        images: [
            {
                url: '/discord-banner.png',
                width: 1200,
                height: 630,
                alt: 'Qassem | Instant Bill Splitter',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Qassem | Instant Bill Splitter',
        description:
            'Split expenses in TND with friends in seconds. No sign-up required, auto-deletes when everyone leaves.',
        images: ['/discord-banner.png'],
    },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
            suppressHydrationWarning
        >
            <body className="min-h-full flex flex-col">
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >  
                    <ToasterProvider>
                        <Suspense fallback={null}>
                            <DynamicTitle />
                        </Suspense>
                        <FaviconSwitcher />
                        {children}
                    </ToasterProvider>
                </ThemeProvider>
            </body>
        </html>
    )
}
