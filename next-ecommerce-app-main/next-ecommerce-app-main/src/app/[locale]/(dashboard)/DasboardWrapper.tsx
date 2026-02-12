'use client';

import Navbar from "@/components/ui/layout/Navbar";
import BannerSection from "./BannerSection";
import PromotionsSection from "./PromotionSection";
import ProductSection from "./ProductSection";
import OfferSection from "./OfferSection";
import BrandSection from "./BrandSection";
import FAQSection from "./FAQSection";
import CategorySection from "./CategorySection";
import { useBanners } from "@/satelite/services/bannerService";

export default function DashboardWrapper() {

    const { data: banners, isPending } = useBanners({
        mediaType: 'Banner',
    });

    return (
        <>
            <Navbar />
            <BannerSection />
            <section id="categories">
                <CategorySection />
            </section>
            <PromotionsSection
                banners={banners?.data}
                isPending={isPending}
            />
            <section id="products">
                <ProductSection />
            </section>
            <OfferSection
                banners={banners?.data}
                isPending={isPending}
            />
            <section id="brands">
                <BrandSection />
            </section>
            <section id="faqs">
                <FAQSection
                    banners={banners?.data}
                    isPending={isPending}
                />
            </section>
        </>
    )
}