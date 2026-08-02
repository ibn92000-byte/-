"use client";

import { useState } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import ProductCard from "@/app/components/ProductCard";
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  LayoutList,
  ChevronDown,
  X,
  Star,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "سماعات لاسلكية بلوتوث مع خاصية عزل الضوضاء",
    slug: "wireless-headphones",
    price: 299,
    comparePrice: 499,
    rating: 4.5,
    reviewCount: 128,
    storeName: "متجر التقنية",
    isFeatured: true,
  },
  {
    id: 2,
    name: "ساعة ذكية رياضية مع شاشة AMOLED",
    slug: "smart-watch",
    price: 599,
    comparePrice: 799,
    rating: 4.8,
    reviewCount: 256,
    storeName: "عالم الأجهزة",
    isFeatured: true,
  },
  {
    id: 3,
    name: "حقيبة ظهر عصرية للـ laptops بحجم 15.6 إنش",
    slug: "laptop-bag",
    price: 149,
    comparePrice: 249,
    rating: 4.2,
    reviewCount: 89,
    storeName: "أزياء مودرن",
  },
  {
    id: 4,
    name: "شاحن لاسلكي سريع بقوة 15 واط",
    slug: "wireless-charger",
    price: 79,
    comparePrice: 129,
    rating: 4.0,
    reviewCount: 67,
    storeName: "متجر التقنية",
  },
  {
    id: 5,
    name: "سماعة بلوتوث متحركة مع إضاءة LED",
    slug: "bluetooth-speaker",
    price: 189,
    comparePrice: 299,
    rating: 4.6,
    reviewCount: 312,
    storeName: "عالم الصوت",
    isFeatured: true,
  },
  {
    id: 6,
    name: "ماوس لاسلكي ergonomic للكمبيوتر",
    slug: "wireless-mouse",
    price: 99,
    comparePrice: 159,
    rating: 4.3,
    reviewCount: 178,
    storeName: "متجر التقنية",
  },
  {
    id: 7,
    name: "لوحة مفاتيح ميكانيكية مضيئة للألعاب",
    slug: "mechanical-keyboard",
    price: 249,
    comparePrice: 399,
    rating: 4.7,
    reviewCount: 203,
    storeName: "عالم الأجهزة",
    isFeatured: true,
  },
  {
    id: 8,
    name: "كاميرا ويب HD للبث المباشر",
    slug: "webcam-hd",
    price: 179,
    comparePrice: 279,
    rating: 4.4,
    reviewCount: 156,
    storeName: "متجر التقنية",
  },
  {
    id: 9,
    name: "حزمة بطاريات شحنائية AAA",
    slug: "rechargeable-batteries",
    price: 45,
    comparePrice: 75,
    rating: 4.1,
    reviewCount: 89,
    storeName: "عالم الأجهزة",
  },
  {
    id: 10,
    name: "مكيف محمول شخصي",
    slug: "portable-ac",
    price: 349,
    comparePrice: 549,
    rating: 4.5,
    reviewCount: 178,
    storeName: "المنزل الذكي",
    isFeatured: true,
  },
  {
    id: 11,
    name: "مكنسة روبوتية ذكية",
    slug: "robot-vacuum",
    price: 1299,
    comparePrice: 1999,
    rating: 4.8,
    reviewCount: 432,
    storeName: "المنزل الذكي",
  },
  {
    id: 12,
    name: "ساعة كمبيوتر أنيقة للرجال",
    slug: "men-watch",
    price: 199,
    comparePrice: 349,
    rating: 4.3,
    reviewCount: 145,
    storeName: "أزياء مودرن",
  },
];

const categories = [
  { name: "جميع الفئات", slug: "", count: 1250 },
  { name: "إلكترونيات", slug: "electronics", count: 450 },
  { name: "أجهزة الكمبيوتر", slug: "computers", count: 120 },
  { name: "هواتف ذكية", slug: "phones", count: 89 },
  { name: "أجهزة لوحية", slug: "tablets", count: 45 },
  { name: "ألعاب فيديو", slug: "gaming", count: 234 },
  { name: "أجهزة منزلية", slug: "home-appliances", count: 189 },
  { name: "أزياء وملابس", slug: "fashion", count: 321 },
  { name: "رياضة ولياقة", slug: "sports", count: 156 },
];

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#0f172a]">
        {/* Page Header */}
        <div className="bg-gradient-to-l from-[#1a365d] to-[#0f172a] py-8">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-3xl font-bold text-white mb-2">المنتجات</h1>
            <p className="text-slate-400">اكتشف مجموعتنا المتنوعة من المنتجات</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-72 shrink-0">
              <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 sticky top-24">
                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    بحث
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ابحث عن منتجات..."
                      className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 pr-10 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h3 className="text-white font-bold mb-4">الفئات</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.slug}
                        onClick={() => setSelectedCategory(cat.slug)}
                        className={`w-full flex items-center justify-between px-4 py-2 rounded-lg transition-colors ${
                          selectedCategory === cat.slug
                            ? "bg-[#3182ce] text-white"
                            : "text-slate-400 hover:bg-slate-700 hover:text-white"
                        }`}
                      >
                        <span className="text-sm">{cat.name}</span>
                        <span className="text-xs opacity-70">{cat.count}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h3 className="text-white font-bold mb-4">نطاق السعر</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) =>
                          setPriceRange([parseInt(e.target.value), priceRange[1]])
                        }
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#3182ce]"
                        placeholder="الحد الأدنى"
                      />
                      <span className="text-slate-500">-</span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) =>
                          setPriceRange([priceRange[0], parseInt(e.target.value)])
                        }
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#3182ce]"
                        placeholder="الحد الأقصى"
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], parseInt(e.target.value)])
                      }
                      className="w-full accent-[#3182ce]"
                    />
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="mb-6">
                  <h3 className="text-white font-bold mb-4">التقييم</h3>
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <button
                        key={rating}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-700 transition-colors"
                      >
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-slate-600"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-slate-400">وأكثر</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl transition-colors">
                  مسح الفلاتر
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4 mb-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  {/* Mobile Filter Toggle */}
                  <button
                    onClick={() => setShowFilters(true)}
                    className="lg:hidden flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-lg text-white"
                  >
                    <SlidersHorizontal className="w-5 h-5" />
                    <span>الفلاتر</span>
                  </button>

                  <p className="text-slate-400 text-sm">
                    عرض <span className="text-white font-bold">{products.length}</span> منتج
                  </p>

                  <div className="flex items-center gap-4">
                    {/* Sort */}
                    <div className="relative">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 pr-8 text-white appearance-none focus:outline-none focus:border-[#3182ce] cursor-pointer"
                      >
                        <option value="newest">الأحدث</option>
                        <option value="price-asc">السعر: من الأقل للأعلى</option>
                        <option value="price-desc">السعر: من الأعلى للأقل</option>
                        <option value="rating">الأعلى تقييماً</option>
                        <option value="popular">الأكثر مبيعاً</option>
                      </select>
                      <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>

                    {/* View Mode */}
                    <div className="hidden sm:flex items-center gap-1 bg-slate-700 rounded-lg p-1">
                      <button
                        onClick={() => setViewMode("grid")}
                        className={`p-2 rounded-lg transition-colors ${
                          viewMode === "grid"
                            ? "bg-[#3182ce] text-white"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        <Grid3X3 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setViewMode("list")}
                        className={`p-2 rounded-lg transition-colors ${
                          viewMode === "list"
                            ? "bg-[#3182ce] text-white"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        <LayoutList className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    : "space-y-4"
                }
              >
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-8 flex items-center justify-center gap-2">
                <button className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:border-[#3182ce] transition-colors">
                  السابق
                </button>
                {[1, 2, 3, 4, 5].map((page) => (
                  <button
                    key={page}
                    className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                      page === 1
                        ? "bg-[#3182ce] text-white"
                        : "bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:border-[#3182ce]"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:border-[#3182ce] transition-colors">
                  التالي
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowFilters(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-[#0f172a] border-l border-slate-700 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">الفلاتر</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              {/* Mobile Filters Content */}
              <div className="space-y-6">
                {/* Categories */}
                <div>
                  <h3 className="text-white font-bold mb-4">الفئات</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.slug}
                        onClick={() => setSelectedCategory(cat.slug)}
                        className={`w-full flex items-center justify-between px-4 py-2 rounded-lg transition-colors ${
                          selectedCategory === cat.slug
                            ? "bg-[#3182ce] text-white"
                            : "text-slate-400 hover:bg-slate-700"
                        }`}
                      >
                        <span className="text-sm">{cat.name}</span>
                        <span className="text-xs opacity-70">{cat.count}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="text-white font-bold mb-4">نطاق السعر</h3>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([parseInt(e.target.value), priceRange[1]])
                      }
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm"
                      placeholder="الحد الأدنى"
                    />
                    <span className="text-slate-500">-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], parseInt(e.target.value)])
                      }
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm"
                      placeholder="الحد الأقصى"
                    />
                  </div>
                </div>

                {/* Apply Button */}
                <button
                  onClick={() => setShowFilters(false)}
                  className="w-full bg-[#3182ce] hover:bg-[#2b6cb0] text-white py-3 rounded-xl font-bold transition-colors"
                >
                  تطبيق الفلاتر
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
