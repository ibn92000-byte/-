import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import Link from "next/link";
import {
  Truck,
  Shield,
  CreditCard,
  Headphones,
  ChevronLeft,
  TrendingUp,
  Zap,
  Gift,
} from "lucide-react";

const sampleProducts = [
  {
    id: "1",
    name: "مكياج عالي الجودة",
    price: 2500,
    comparePrice: 4000,
    rating: 4.5,
    reviewCount: 128,
    storeName: "متجر الجمال",
    isFeatured: true,
    image: "💄",
    category: "makeup",
  },
  {
    id: "2",
    name: "نظارات شمسية أنيقة",
    price: 1800,
    comparePrice: 2500,
    rating: 4.8,
    reviewCount: 256,
    storeName: "أزياء مودرن",
    isFeatured: true,
    image: "🕶️",
    category: "sunglasses",
  },
  {
    id: "3",
    name: "حذاء رياضي عصري",
    price: 3500,
    comparePrice: 5000,
    rating: 4.2,
    reviewCount: 89,
    storeName: "عالم الأحذية",
    image: "👟",
    category: "shoes",
  },
  {
    id: "4",
    name: "حجاب أنيق قطن",
    price: 800,
    comparePrice: 1200,
    rating: 4.0,
    reviewCount: 67,
    storeName: "أزياء مودرن",
    image: "🧕",
    category: "hijab",
  },
  {
    id: "5",
    name: "شنطة يد نسائية",
    price: 4500,
    comparePrice: 6000,
    rating: 4.6,
    reviewCount: 312,
    storeName: "عالم الأزياء",
    isFeatured: true,
    image: "👜",
    category: "bags",
  },
  {
    id: "6",
    name: "عطر فرنسي أصلي",
    price: 8000,
    comparePrice: 12000,
    rating: 4.9,
    reviewCount: 445,
    storeName: "متجر العطور",
    isFeatured: true,
    image: "🧴",
    category: "perfume",
  },
];

const categories = [
  { name: "مكياج وعناية", icon: "💄", slug: "makeup", count: 1250 },
  { name: "نظارات شمسية", icon: "🕶️", slug: "sunglasses", count: 890 },
  { name: "أحذية عصرية", icon: "👟", slug: "shoes", count: 567 },
  { name: "حجابات وملابس", icon: "🧕", slug: "hijab", count: 432 },
];

const features = [
  {
    icon: Truck,
    title: "شحن سريع",
    description: "توصيل سريع لجميع أنحاء الجزائر",
  },
  {
    icon: Shield,
    title: "دفع آمن",
    description: "حماية كاملة لبياناتك",
  },
  {
    icon: CreditCard,
    title: "الدفع عند الاستلام",
    description: "ادفع عند استلام طلبك",
  },
  {
    icon: Headphones,
    title: "دعم فني",
    description: "فريق دعم متاح لمساعدتك",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-l from-[#1a365d] via-[#2b6cb0] to-[#3182ce] overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-20 w-72 h-72 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#63b3ed] rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm text-white">🏬 سوقي إكسبريس - الخيار الأول في الجزائر</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                  تسوق بكل أمان،
                  <span className="block text-[#63b3ed]">الدفع عند الاستلام!</span>
                </h1>
                <p className="text-lg text-slate-200 mb-8 leading-relaxed">
                  منصة سوقي إكسبريس توفر لكم أرقى المنتجات الحصرية بأسعار تنافسية مع خدمة توصيل فائقة السرعة لباب المنزل.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/products"
                    className="bg-white text-[#1a365d] px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-colors inline-flex items-center gap-2"
                  >
                    ابدأ التسوق الآن
                    <ChevronLeft className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              <div className="hidden md:block relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    {categories.map((cat) => (
                      <div key={cat.slug} className="bg-gradient-to-br from-[#63b3ed] to-[#3182ce] rounded-2xl p-6 text-center">
                        <div className="text-5xl mb-2">{cat.icon}</div>
                        <p className="text-white font-medium">{cat.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bar */}
        <section className="bg-[#0f172a] border-b border-slate-700">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#3182ce]/20 rounded-xl flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-[#3182ce]" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-sm">{feature.title}</h3>
                    <p className="text-slate-400 text-xs hidden sm:block">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-12 bg-[#0f172a]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white">تصفح بالتصنيفات</h2>
                <p className="text-slate-400 mt-1">اكتشف أرقى مجموعاتنا المختارة بعناية لأجلك</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/products?category=${category.slug}`}
                  className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-center hover:border-[#3182ce]/50 hover:bg-slate-800 transition-all group"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="text-white font-medium text-sm">{category.name}</h3>
                  <p className="text-slate-500 text-xs mt-1">{category.count} منتج</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-12 bg-[#0f172a]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-[#3182ce]" />
                  <span className="text-[#3182ce] font-medium text-sm">🔥 منتجات مميزة لك</span>
                </div>
                <h2 className="text-2xl font-bold text-white">تصفح المنتجات الحصرية النشطة في المنصة</h2>
              </div>
              <Link
                href="/products"
                className="text-[#3182ce] hover:text-[#63b3ed] flex items-center gap-1 transition-colors"
              >
                عرض الكل
                <ChevronLeft className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sampleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Promo Banner */}
        <section className="py-12 bg-[#0f172a]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-l from-[#1a365d] to-[#3182ce] rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-1/4 translate-y-1/4" />
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Gift className="w-6 h-6 text-yellow-400" />
                    <span className="text-yellow-400 font-bold">عرض خاص</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    خصم 30% على طلبك الأول
                  </h2>
                  <p className="text-slate-200 mb-6 max-w-lg">
                    استخدم كود <span className="bg-white/20 px-3 py-1 rounded-lg font-mono font-bold">WELCOME30</span> عند الدفع واستمتع بخصم 30%
                  </p>
                  <Link
                    href="/products"
                    className="bg-white text-[#1a365d] px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-colors inline-flex items-center gap-2"
                  >
                    تسوق الآن
                    <ChevronLeft className="w-5 h-5" />
                  </Link>
                </div>
                <div className="text-9xl opacity-30 hidden md:block">🎉</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
