import OfferSectionSkeleton from "@/components/skeletons/dashboard/OfferSectionSkeleton";
import { DEFAULT_PROMO_IMAGE } from "@/lib/constant";
import { Banner } from "@/types/banner/banner";
import Image from "next/image";
import Link from "next/link";

type OfferSectionProps = {
    banners?: Banner[];
    isPending?: boolean;
};

export default function OfferSection({ banners = [], isPending = false }: OfferSectionProps) {
    if (isPending) {
        return <OfferSectionSkeleton />;
    }

    const banner = banners[4] ?? {
        url: DEFAULT_PROMO_IMAGE,
        name: "Special Offer",
    };

    return (
        <section className="w-full py-5 sm:py-7 px-2 sm:px-4">
            <Link href={banner.path || "#"} className="block">
                <div className="max-h-[200px] sm:max-h-[400px] overflow-hidden group relative rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
                    <Image
                        src={banner.url}
                        alt={banner.name}
                        width={1600}
                        height={450}
                        className="object-cover w-full h-full rounded-lg group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                </div>
            </Link>
        </section>
    );
}
