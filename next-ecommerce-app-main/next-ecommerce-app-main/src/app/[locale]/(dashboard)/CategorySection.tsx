'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslations } from "next-intl";

const categories = [
    { key: "bread", icon: '/images/categories/bread.png', bgColor: 'bg-gradient-to-r from-[#0a5b54] to-[#05433E]' },
    { key: "beverages", icon: '/images/categories/beverages.png', bgColor: 'bg-gradient-to-r from-[#166088] to-[#0D4A6B]' },
    { key: "instantFood", icon: '/images/categories/instant-food.png', bgColor: 'bg-gradient-to-r from-[#A04D1A] to-[#833A0E]' },
    { key: "snacks", icon: '/images/categories/snacks.png', bgColor: 'bg-gradient-to-r from-[#943838] to-[#742A2A]' },
    { key: "homeEssentials", icon: '/images/categories/household.png', bgColor: 'bg-gradient-to-r from-[#0B663B] to-[#064D2B]' },
    { key: "personalCare", icon: '/images/categories/personal-care.png', bgColor: 'bg-gradient-to-r from-[#5B3875] to-[#452A59]' },
    { key: "dairyProducts", icon: '/images/categories/milk.png', bgColor: 'bg-gradient-to-r from-[#8C4C2B] to-[#6E371C]' },
];

export default function CategorySection() {
    const t = useTranslations("home.categories");
    const router = useRouter();
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        const { current } = scrollRef;
        if (current) {
            const scrollAmount = 192;

            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section className="w-full px-2 sm:px-4 pt-8 sm:pt-10">
            <div className="container mx-auto relative">
                {/* Header */}
                <div className="mb-3 sm:mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                    <div>
                        <h2 className="text-xl sm:text-3xl font-extrabold text-green-800 mb-1 sm:mb-2">{t("title")}</h2>
                        <p className="text-sm sm:text-base text-gray-600">{t("subtitle")}</p>
                    </div>
                    <Link href="/categories">
                        <button className="border border-green-800 text-green-800 px-3 py-1.5 sm:px-4 sm:py-2 rounded hover:bg-green-100 mt-2 sm:mt-0 text-sm sm:text-base">
                            {t("viewAll")}
                        </button>
                    </Link>
                </div>

                {/* Scroll Buttons */}
                <button
                    aria-label={t("scrollLeft")}
                    className="absolute left-1 sm:left-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-1.5 sm:p-2 rounded-full shadow-md hover:bg-opacity-75 transition-colors z-10 border border-gray-300"
                    onClick={() => scroll('left')}
                    style={{ zIndex: 2 }}
                >
                    <FiArrowLeft className="w-4 h-4 sm:w-6 sm:h-6 text-gray-800" />
                </button>
                <button
                    aria-label={t("scrollRight")}
                    className="absolute right-1 sm:right-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-1.5 sm:p-2 rounded-full shadow-md hover:bg-opacity-75 transition-colors z-10 border border-gray-300"
                    onClick={() => scroll('right')}
                    style={{ zIndex: 2 }}
                >
                    <FiArrowRight className="w-4 h-4 sm:w-6 sm:h-6 text-gray-800" />
                </button>

                {/* Category Cards */}
                <div
                    className="flex gap-2 sm:gap-4 overflow-x-auto overflow-y-hidden no-scrollbar px-1 sm:px-4 py-3 sm:py-4 relative"
                    ref={scrollRef}
                    style={{
                        WebkitOverflowScrolling: 'touch',
                        scrollbarWidth: 'none',
                    }}
                >
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            className={`relative min-w-[110px] sm:min-w-[160px] md:min-w-[192px] h-36 sm:h-48 md:h-64 flex-shrink-0 rounded-xl ${category.bgColor} overflow-hidden transition-transform hover:scale-105 cursor-pointer`}
                            onClick={() => router.push(`/products?category=${encodeURIComponent(category.key)}`)}
                        >
                            <div className='absolute inset-0 bg-[url("/images/patterns/contour.svg")] bg-cover z-0'></div>
                            <div className="absolute inset-0 flex flex-col justify-between items-center p-2 sm:p-4">
                                <div className="text-center">
                                    <h3 className="text-base sm:text-lg font-bold text-white">{t(`${category.key}.title`)}</h3>
                                    <p className="text-xs sm:text-sm text-white opacity-80">{t(`${category.key}.subtitle`)}</p>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 flex justify-center">
                                    <Image
                                        src={category.icon}
                                        alt={t(`${category.key}.title`)}
                                        width={70}
                                        height={70}
                                        className="object-contain mb-[-7px] sm:mb-[-12px] md:mb-[-15px] sm:w-[130px] md:w-[170px]"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}