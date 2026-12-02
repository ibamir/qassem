import { HeaderLoader } from "@/components/expensePage/loaders";
import Header from "@/components/header";
import Content from "@/components/landing-page/content";
import { Suspense } from "react"


export default function Home() {
    return (
        <div className='w-full h-screen flex flex-col items-center gap-8 p-3'>
            <Suspense fallback={<HeaderLoader />}>
                <Header />
                <Content />
            </Suspense>
        </div>
    )
}
