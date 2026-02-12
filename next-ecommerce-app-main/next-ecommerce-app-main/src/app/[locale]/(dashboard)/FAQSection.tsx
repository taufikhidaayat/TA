'use client';

import { useState } from "react";
import Image from "next/image";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import { Banner } from "@/types/banner/banner";
import FAQImageSkeleton from "@/components/skeletons/dashboard/FAQImageSkeleton";
import { DEFAULT_BANNER_FAQ } from "@/lib/constant";
import { useTranslations } from "next-intl";

type FAQSectionProps = {
    banners?: Banner[];
    isPending?: boolean;
};

export default function FAQSection({ banners = [], isPending = false }: FAQSectionProps) {
    const t = useTranslations("home.faq");
    const [activeIndices, setActiveIndices] = useState<Set<number>>(new Set([0]));

    const faqData = t.raw("items") as { question: string; answer: string }[];

    const handleToggle = (index: number) => {
        setActiveIndices(prev => {
            const newSet = new Set(prev);
            if (newSet.has(index)) {
                newSet.delete(index);
            } else {
                newSet.add(index);
            }
            return newSet;
        });
    };

    const imageSrc = banners?.[5]?.url || DEFAULT_BANNER_FAQ;
    const imageAlt = banners?.[5]?.name || "FAQ Image";

    return (
        <section className="w-full py-3 sm:py-7 px-2 sm:px-4">
            <div className="container mx-auto flex flex-col lg:flex-row items-start gap-4 sm:gap-10">
                {/* Left Image */}
                <div className="relative flex-shrink-0 w-full lg:w-[40%] flex mb-2 lg:mb-0">
                    {isPending ? (
                        <FAQImageSkeleton />
                    ) : (
                        <div className="relative w-full h-auto flex-1 bg-white rounded-lg shadow-lg overflow-hidden">
                            <Image
                                src={imageSrc}
                                alt={imageAlt}
                                width={300}
                                height={320}
                                className="w-full h-auto max-h-64 sm:max-h-[400px] object-cover rounded-lg"
                            />
                        </div>
                    )}
                </div>

                {/* FAQ List */}
                <div className="w-full lg:w-[60%]">
                    <div className="space-y-1 sm:space-y-2 text-green-900">
                        {faqData.map((faq, idx) => (
                            <div key={idx} className="border-b border-gray-300">
                                <button
                                    className="flex justify-between items-center w-full text-left py-2 sm:py-4 text-base sm:text-lg font-semibold focus-visible:outline-none transition-all"
                                    onClick={() => handleToggle(idx)}
                                >
                                    <span className="font-semibold">{faq.question}</span>
                                    {activeIndices.has(idx) ? (
                                        <BiChevronUp className="text-green-700" size={18} />
                                    ) : (
                                        <BiChevronDown className="text-gray-500" size={18} />
                                    )}
                                </button>
                                {activeIndices.has(idx) && (
                                    <div className="pl-2 sm:pl-4 pb-2 sm:pb-4 text-gray-700 text-sm sm:text-base">
                                        <p>{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}