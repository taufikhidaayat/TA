'use client';

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function BannerSection() {
    const t = useTranslations("home.banner");
    return (
        <section
            className="text-white py-4 sm:py-8 rounded-3xl relative mt-4 sm:mt-6 w-full"
            style={{
                backgroundImage: 'url("/images/background-banner-background.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <div className="w-full max-w-full mx-auto px-2 sm:px-6 lg:px-16">
                <div
                    className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-2 sm:p-6 md:p-8 flex flex-col md:flex-row items-center gap-3 sm:gap-6 md:gap-12 transition-transform transform hover:scale-105 hover:shadow-2xl relative overflow-hidden"
                >
                    {/* Background */}
                    <div
                        className="absolute inset-0 -z-10"
                        style={{
                            backgroundImage: 'url("/images/banner-background.jpg")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            opacity: 0.7,
                        }}
                    ></div>

                    {/* Text Section */}
                    <div className="md:w-1/2 text-center md:text-left text-gray-800 z-10">
                        <p className="bg-green-700 px-3 py-0.5 sm:px-4 sm:py-1 inline-block rounded-full text-xs sm:text-sm mb-2 sm:mb-4 shadow-md text-white">
                            {t("badge")}
                        </p>
                        <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold leading-tight mb-2 sm:mb-4">
                            {t("title")}
                        </h1>
                        <p className="text-sm sm:text-lg mb-3 sm:mb-6 text-gray-600">
                            {t("description")}
                        </p>
                        <Link
                            href="/products"
                            className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold shadow-lg transition-transform transform hover:scale-105 focus:ring-2 sm:focus:ring-4 focus:ring-orange-300 inline-block text-center text-sm sm:text-base"
                        >
                            {t("cta")}
                        </Link>
                    </div>

                    {/* Image Section */}
                    <div className="md:w-1/2 relative z-10">
                        <div className="absolute inset-0 flex justify-center items-center -z-10">
                            <div className="bg-green-500 opacity-60 rounded-full blur-3xl w-48 h-48 sm:w-96 sm:h-96"></div>
                        </div>
                        <Image
                            src="/images/banner.png"
                            alt={t("imageAlt")}
                            width={180}
                            height={180}
                            className="w-full max-w-[120px] sm:max-w-xs mx-auto rounded-2xl transition-transform transform hover:scale-105"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}