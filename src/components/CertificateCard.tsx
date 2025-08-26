import React from "react";

type CertificateCardProps = {
    imageSrc: string;
    title: string;
    description: string;
    certificateLink: string;
    certificateLinkText?: string;
};

export default  function CertificateCard({
    imageSrc,
    title,
    description,
    certificateLink,
    certificateLinkText = "Click here",
}: CertificateCardProps) {
    return (
        <div className="flex flex-col justify-start items-center w-full max-w-[500px] relative overflow-hidden gap-[17px] p-8 rounded-xl bg-white/10">
            <img
                src={imageSrc}
                className="self-stretch flex-grow-0 flex-shrink-0 h-full aspect-video rounded-xl object-cover"
                alt={title}
            />
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative">
                <h2 className="self-stretch font-serif flex-grow-0 flex-shrink-0 w-full text-[64px] text-left text-white">
                    {title}
                </h2>
                <p className="self-stretch font-sans flex-grow-0 flex-shrink-0 w-full text-[32px] text-left text-white">
                    {description}
                </p>
            </div>
            <div className="flex flex-col justify-start items-start self-stretch flex-grow-0 flex-shrink-0 relative">
                <h3 className="self-stretch font-serif flex-grow-0 flex-shrink-0 w-full text-[40px] text-left text-white">
                    Certificate Link
                </h3>
                <a
                    href={certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-stretch flex-grow-0 flex-shrink-0 w-full text-[32px] text-left text-white underline hover:text-blue-300 transition-colors"
                >
                    {certificateLinkText}
                </a>
            </div>
        </div>
    );
}

