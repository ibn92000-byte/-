"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";

interface ProductCardProps {
  product: {
    id: string | number;
    name: string;
    slug?: string;
    price: number;
    comparePrice?: number;
    image?: string;
    rating?: number;
    reviewCount?: number;
    storeName?: string;
    isFeatured?: boolean;
    category?: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden group hover:border-[#3182ce]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#3182ce]/10">
      {/* Image */}
      <Link href={`/product/${product.id}`} className="block relative">
        <div className="aspect-square bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="text-6xl">📦</div>
          )}
        </div>

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {discount > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
              -{discount}%
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-[#3182ce] text-white text-xs font-bold px-2 py-1 rounded-lg">
              مميز
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            // Add to wishlist logic
          }}
          className="absolute top-3 left-3 w-10 h-10 bg-slate-900/80 hover:bg-red-500 rounded-full flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
        >
          <Heart className="w-5 h-5 text-white" />
        </button>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Store Name */}
        {product.storeName && (
          <p className="text-xs text-[#3182ce] mb-1">{product.storeName}</p>
        )}

        {/* Product Name */}
        <Link href={`/product/${product.id}`}>
          <h3 className="text-white font-medium line-clamp-2 hover:text-[#3182ce] transition-colors min-h-[48px]">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        {product.rating !== undefined && (
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= (product.rating || 0)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-slate-600"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-slate-500">
              ({product.reviewCount || 0})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xl font-bold text-[#63b3ed]">
            {product.price} ر.س
          </span>
          {product.comparePrice && (
            <span className="text-sm text-slate-500 line-through">
              {product.comparePrice} ر.س
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button className="w-full mt-4 bg-[#3182ce] hover:bg-[#2b6cb0] text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-colors font-medium">
          <ShoppingCart className="w-5 h-5" />
          <span>أضف للسلة</span>
        </button>
      </div>
    </div>
  );
}
