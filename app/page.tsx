import Header from '@/components/header'
import Content from '@/components/landing-page/content'

export default function Home() {
    return (
        <div className="flex min-h-dvh w-full flex-col gap-5 p-4 sm:gap-6 sm:p-6 md:h-dvh md:min-h-0 md:overflow-hidden">
            {/* Global header */}
            <div className="mx-auto w-full max-w-7xl lg:max-w-8/10 shrink-0">
                <Header />
            </div>

            <Content />
        </div>
    )
}
