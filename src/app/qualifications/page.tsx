'use client'
import CertificateCard from "../../components/CertificateCard"

export default function Qualifications() {
    return (
        <div className="relative flex flex-col pt-24 w-dvw h-dvh font-sans px-4 sm:px-8 md:px-12 lg:px-16 gap-8">
            {/* Title */}
            <div>
                <h1 className="font-serif text-5xl sm:text-8xl">Qualifications</h1>
            </div>
            {/* Grid */}
            <div className="grid grid-cols-5 grid-rows-5 gap-4">
                <div className="font-sans col-span-3 row-span-3">
                    <CertificateCard 
                        imageSrc="https://pll.harvard.edu/sites/default/files/styles/16_9_medium/public/course/CS50P_pll.png?itok=YoOeOqcS"
                        title="Harvard CS50P"
                        description="Harvard’s own Python course, taught by David Malan."
                        certificateLink="123"
                        />
                </div>
            </div>
        </div>
    )
}