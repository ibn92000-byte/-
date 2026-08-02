"use client";

import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { Star, Store, Package, TrendingUp, ChevronLeft } from "lucide-react";

const stores = [
  {
    id: 1,
    name: "متجر التقنية",
    slug: "tech-store",
    description: "أفضل الأجهزة التقنية والإلكترونيات",
    products: 234,
    rating: 4.8,
    sales: "10K+",
    isVerified: true,
  },
  {
    id: 2,
    name: "عالم الأجهزة",
    slug: "devices-world",
    description: "أجهزة إلكترونية متنوعة بجودة عالية",
    products: 189,
    rating: 4.7,
    sales: "8K+",
    isVerified: true,
  },
  {
    id: 3,
    name: "أزياء مودرن",
    slug: "modern-fashion",
    description: "أحدث صيحات الموضة للأطفال والكبار",
    products: 456,
    rating: 4.9,
    sales: "15K+",
    isVerified: true,
  },
  {
    id: 4,
    name: "عالم الصوت",
    slug: "audio-world",
    description: "سماعات ومكبرات صوت عالية الجودة",
    products: 98,
    rating: 4.6,
    sales: "5K+",
    isVerified: true,
  },
  {
    id: 5,
    name: "المنزل الذكي",
    slug: "smart-home",
    description: "أجهزة منزلية ذكية ومتطورة",
    products: 167,
    rating: 4.8,
    sales: "7K+",
    isVerified: true,
  },
  {
    id: 6,
    name: " متجر الرياضة",
    slug: "sports-store",
    description: "معدات رياضية وأدوات لياقة بدنية",
    products: 213,
    rating: 4.5,
    sales: "4K+",
    isVerified: false,
  },
];

export default function StoresPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#0f172a] py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">المتاجر</h1>
            <p className="text-slate-400">اكتشف أفضل المتاجر على منصتنا</p>
          </div>

          {/* Stores Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <Link
                key={store.id}
                href={`/store/${store.slug}`}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-[#3182ce]/50 transition-all group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#2b6cb0] to-[#63b3ed] rounded-2xl flex items-center justify-center text-3xl shrink-0 group-hover:scale-110 transition-transform">
                    🏪
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white">{store.name}</h3>
                      {store.isVerified && (
                        <span className="bg-[#3182ce] text-white text-xs px-2 py-0.5 rounded-full">
                          ✓ موثق
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-sm mt-1">{store.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-700">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-white font-bold">{store.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <Package className="w-4 h-4" />
                    <span className="text-sm">{store.products} منتج</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">{store.sales} مبيعة</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#3182ce] text-sm font-medium">
                    زيارة المتجر
                  </span>
                  <ChevronLeft className="w-5 h-5 text-[#3182ce] group-hover:-translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
