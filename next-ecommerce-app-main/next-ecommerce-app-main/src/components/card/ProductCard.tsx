import { Product } from "@/types/product/product";
import { formatRating } from "@/utils/formatRating";
import Image from "next/image";
import Link from "next/link";
import { AiFillStar } from "react-icons/ai";
import { useTranslations } from "next-intl";

type ProductCardProps = {
    product: Product;
};

const getDiscountedPrice = (price: number, discount: number) =>
    Math.max(0, price - price * discount / 100);

export default function ProductCard({ product }: ProductCardProps) {
    const t = useTranslations("products.detail");
    const hasDiscount = (product.discountPercentage ?? 0) > 0;
    const discountedPrice = hasDiscount
        ? getDiscountedPrice(product.price, product.discountPercentage ?? 0)
        : product.price;
    const imageUrl = product.imageUrl || "/fallback-image.jpg";

    return (
        <Link href={`/products/${product.id}`} passHref>
            <div className="group bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden hover:shadow-lg hover:scale-105 transform transition-all duration-300 cursor-pointer">
                <div className="relative">
                    {/* Product Image */}
                    <div className="relative w-full h-40 sm:h-44 flex items-center justify-center bg-gray-50 p-2 sm:p-4">
                        <Image
                            src={imageUrl}
                            alt={`Gambar ${product.name}`}
                            width={300}
                            height={300}
                            className="w-auto h-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>

                    {/* Product Labels */}
                    {hasDiscount && (
                        <div className="absolute top-2 left-2">
                            <span className="bg-red-600 text-white text-xs sm:text-xs font-semibold px-2 py-1 rounded mt-1 block">
                                {product.discountPercentage}% {t("off")}
                            </span>
                        </div>
                    )}
                    {product.categoryName && (
                        <span className="absolute top-2 right-2">
                            <span className="bg-yellow-400 text-white text-xs sm:text-xs font-semibold px-2 py-1 rounded mt-1 block">
                                {product.categoryName}
                            </span>
                        </span>
                    )}
                </div>

                {/* Product Info */}
                <div className="p-2 sm:p-4">
                    {/* Product Name */}
                    <div className="mb-1 sm:mb-2">
                        <p className="text-xs text-gray-500 font-medium">
                            {product.brandName || "-"}
                        </p>
                        <h3 className="font-medium text-xs sm:text-sm text-green-800 line-clamp-2">
                            {product.name}
                        </h3>
                    </div>

                    {/* Product Weight & Rating */}
                    <div className="flex items-center justify-between mb-2 sm:mb-4">
                        <p className="text-xs text-gray-500">
                            {product.weight} {product.weightUnit}
                        </p>
                        <div className="flex items-center space-x-1">
                            <AiFillStar className="w-4 h-4 text-yellow-500" />
                            <span className="text-xs text-gray-700">
                                {formatRating(product.averageRating || 0)}
                            </span>
                        </div>
                    </div>

                    {/* Pricing Section */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <p className="text-sm sm:text-lg font-semibold text-green-800">
                                Rp {discountedPrice.toLocaleString("id-ID")}
                            </p>
                            {hasDiscount && (
                                <p className="text-xs text-gray-400 line-through">
                                    Rp {product.price.toLocaleString("id-ID")}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
