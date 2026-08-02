"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import ProductCard from "@/app/components/ProductCard";
import {
  ShoppingCart,
  Heart,
  Share2,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Store,
  Minus,
  Plus,
  ChevronLeft,
  Check,
} from "lucide-react";

const relatedProducts = [
  {
    id: 7,
    name: "لوحة مفاتيح ميكانيكية مضيئة للألعاب",
    slug: "mechanical-keyboard",
    price: 249,
    comparePrice: 399,
    rating: 4.7,
    reviewCount: 203,
    storeName: "عالم الأجهزة",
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
  },
];

export default function ProductDetailsPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlist, setIsWishlist] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  const product = {
    id: 1,
    name: "سماعات لاسلكية بلوتوث مع خاصية عزل الضوضاء Pro Max",
    price: 299,
    comparePrice: 499,
    description:
      "استمتع بتجربة صوتية استثنائية مع سماعاتنا اللاسلكية البلوتوث. تأتي بخاصية عزل الضوضاء المتقدمة التي تمنع أي ضوضاء خارجية من الوصول إليك، مما يمنحك صوتاً نقياً وواضحاً. تصميم مريح يناسب الاستخدام لفترات طويلة مع بطارية تدوم حتى 30 ساعة.",
    features: [
      "عزل الضوضاء النشطANC",
      "بلوتوث 5.0 للاتصال المستقر",
      "بطارية تدوم حتى 30 ساعة",
      "مقاومة للماء والعرق IPX4",
      "تصميم قابل للطي للحمل السهل",
      "مicrofon مدمج للمكالمات",
    ],
    specifications: {
      brand: "AudioTech",
      model: "AT-PRO-MAX",
      color: "أسود فحمي",
      weight: "250 جرام",
      connectivity: "بلوتوث 5.0",
      battery: "30 ساعة",
      charging: "USB-C",
      warranty: "سنتان",
    },
    rating: 4.5,
    reviewCount: 128,
    stock: 15,
    sku: "AT-PRO-MAX-BLK",
    storeName: "متجر التقنية",
    images: [
      "https://via.placeholder.com/500/1e293b/3182ce?text=Product+1",
      "https://via.placeholder.com/500/1e293b/3182ce?text=Product+2",
      "https://via.placeholder.com/500/1e293b/3182ce?text=Product+3",
      "https://via.placeholder.com/500/1e293b/3182ce?text=Product+4",
    ],
  };

  const reviews = [
    {
      id: 1,
      user: "محمد أحمد",
      rating: 5,
      date: "2024-01-15",
      comment: "منتج ممتاز جداً! جودة الصوت رائعة وخاصية عزل الضوضاء فعالة جداً. أنصح به بشدة.",
    },
    {
      id: 2,
      user: "سارة علي",
      rating: 4,
      date: "2024-01-10",
      comment: "سماعات جيدة جداً ومريحة. البطارية تدوم فترة طويلة. التوصيل كان سريع.",
    },
    {
      id: 3,
      user: "خالد العمري",
      rating: 5,
      date: "2024-01-05",
      comment: "من أفضل السماعات التي اشتريتها. التصميم أنيق والأداء ممتاز.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#0f172a] py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              الرئيسية
            </Link>
            <ChevronLeft className="w-4 h-4" />
            <Link href="/products" className="hover:text-white transition-colors">
              المنتجات
            </Link>
            <ChevronLeft className="w-4 h-4" />
            <span className="text-white">تفاصيل المنتج</span>
          </nav>

          {/* Product Section */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Images */}
            <div>
              <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden mb-4">
                <div className="aspect-square bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                  <span className="text-9xl">🎧</span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-slate-800 rounded-xl flex items-center justify-center border-2 transition-colors ${
                      selectedImage === index
                        ? "border-[#3182ce]"
                        : "border-transparent hover:border-slate-600"
                    }`}
                  >
                    <span className="text-2xl">🎧</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              {/* Store */}
              <Link
                href="/store/metro-tech"
                className="inline-flex items-center gap-2 text-[#3182ce] hover:text-[#63b3ed] mb-4 transition-colors"
              >
                <Store className="w-4 h-4" />
                <span>{product.storeName}</span>
              </Link>

              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= product.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-slate-600"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-slate-400">
                  {product.rating} ({product.reviewCount} تقييم)
                </span>
                <span className="text-slate-500">|</span>
                <span className="text-green-400 flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  متوفر في المخزون
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-6 pb-6 border-b border-slate-700">
                <span className="text-4xl font-bold text-[#63b3ed]">
                  {product.price} ر.س
                </span>
                {product.comparePrice && (
                  <>
                    <span className="text-xl text-slate-500 line-through">
                      {product.comparePrice} ر.س
                    </span>
                    <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-lg text-sm font-bold">
                      وفر {product.comparePrice - product.price} ر.س
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-slate-400 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-white font-medium mb-3">الكمية</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-slate-800 rounded-xl">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-slate-700 rounded-r-xl transition-colors"
                    >
                      <Minus className="w-5 h-5 text-slate-400" />
                    </button>
                    <span className="w-12 text-center text-white font-bold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-slate-700 rounded-l-xl transition-colors"
                    >
                      <Plus className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                  <span className="text-slate-500 text-sm">{product.stock} قطعة متاحة</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <button className="flex-1 min-w-[200px] bg-[#3182ce] hover:bg-[#2b6cb0] text-white py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  أضف إلى السلة
                </button>
                <button
                  onClick={() => setIsWishlist(!isWishlist)}
                  className={`p-4 rounded-xl border transition-colors ${
                    isWishlist
                      ? "bg-red-500/20 border-red-500 text-red-400"
                      : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white hover:border-[#3182ce]"
                  }`}
                >
                  <Heart
                    className={`w-6 h-6 ${isWishlist ? "fill-red-400" : ""}`}
                  />
                </button>
                <button className="p-4 rounded-xl bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:border-[#3182ce] transition-colors">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl">
                  <Truck className="w-5 h-5 text-[#3182ce]" />
                  <span className="text-sm text-slate-300">شحن سريع</span>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl">
                  <Shield className="w-5 h-5 text-[#3182ce]" />
                  <span className="text-sm text-slate-300">ضمان سنتين</span>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl">
                  <RotateCcw className="w-5 h-5 text-[#3182ce]" />
                  <span className="text-sm text-slate-300">إرجاع سهل</span>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl">
                  <Check className="w-5 h-5 text-[#3182ce]" />
                  <span className="text-sm text-slate-300">دفع آمن</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden mb-12">
            <div className="flex border-b border-slate-700">
              {[
                { id: "description", label: "الوصف" },
                { id: "specifications", label: "المواصفات" },
                { id: "features", label: "المميزات" },
                { id: "reviews", label: `التقييمات (${product.reviewCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                    activeTab === tab.id
                      ? "text-[#3182ce] border-b-2 border-[#3182ce]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {activeTab === "description" && (
                <div className="text-slate-300 leading-relaxed">
                  <p>{product.description}</p>
                  <p className="mt-4">
                    سماعات لاسلكية متطورة بتصميم عصري وأنيق. مثالية للاستخدام اليومي
                    سواء في المنزل أو المكتب أو أثناء السفر. تأتي بحقيبة حمل أنيقة
                    للحفاظ على السماعات.
                  </p>
                </div>
              )}

              {activeTab === "specifications" && (
                <div className="space-y-3">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between py-3 border-b border-slate-700 last:border-0"
                    >
                      <span className="text-slate-400">{key}</span>
                      <span className="text-white font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "features" && (
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-slate-300">
                      <Check className="w-5 h-5 text-green-400 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === "reviews" && (
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="bg-slate-800/50 border border-slate-700 rounded-xl p-6"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#2b6cb0] to-[#63b3ed] rounded-full flex items-center justify-center text-white font-bold">
                            {review.user.charAt(0)}
                          </div>
                          <div>
                            <p className="text-white font-medium">{review.user}</p>
                            <p className="text-slate-500 text-sm">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-slate-600"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-slate-300">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">منتجات مشابهة</h2>
              <Link
                href="/products"
                className="text-[#3182ce] hover:text-[#63b3ed] flex items-center gap-1 transition-colors"
              >
                عرض الكل
                <ChevronLeft className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
