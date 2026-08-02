import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { eq, desc, asc } from "drizzle-orm";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";

export default async function HomePage() {
  const [featuredProducts, latestProducts, allCategories] = await Promise.all([
    db.select().from(products).where(eq(products.featured, true)).limit(8),
    db.select().from(products).orderBy(desc(products.createdAt)).limit(8),
    db.select().from(categories),
  ]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-l from-primary-900 via-primary-700 to-primary-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 1200 600" className="w-full h-full">
            <circle cx="200" cy="100" r="150" fill="white" />
            <circle cx="1000" cy="400" r="200" fill="white" />
            <circle cx="700" cy="200" r="80" fill="white" />
          </svg>
        </div>
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-1.5 rounded-full mb-5">
                 المنصة الأولى في الجزائر
              </span>
              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-5">
                تسوق بذكاء <br />
                <span className="text-sky-300">استلم بسرعة</span>
              </h1>
              <p className="text-lg text-slate-200 mb-8 max-w-lg">
                اكتشف آلاف المنتجات بأفضل الأسعار مع توصيل سريع إلى جميع ولايات الجزائر. ادفع عند الاستلام بأمان.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/products" className="bg-white text-primary-900 font-bold px-6 py-3 rounded-xl hover:bg-sky-100 transition shadow-lg">
                  <i className="fa-solid fa-bag-shopping ml-2"></i>
                  تسوق الآن
                </Link>
                <Link href="/about" className="bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-3 rounded-xl hover:bg-white/20 transition border border-white/30">
                  تعرف علينا
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-white/10 rounded-3xl blur-3xl"></div>
                <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-2xl p-4 shadow-xl">
                      <i className="fa-solid fa-truck-fast text-3xl text-primary-500 mb-2"></i>
                      <div className="font-bold text-slate-800">توصيل سريع</div>
                      <div className="text-xs text-slate-500">58 ولاية</div>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-xl">
                      <i className="fa-solid fa-shield-halved text-3xl text-emerald-500 mb-2"></i>
                      <div className="font-bold text-slate-800">دفع آمن</div>
                      <div className="text-xs text-slate-500">عند الاستلام</div>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-xl">
                      <i className="fa-solid fa-medal text-3xl text-amber-500 mb-2"></i>
                      <div className="font-bold text-slate-800">جودة عالية</div>
                      <div className="text-xs text-slate-500">منتجات أصلية</div>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-xl">
                      <i className="fa-solid fa-headset text-3xl text-pink-500 mb-2"></i>
                      <div className="font-bold text-slate-800">دعم 24/7</div>
                      <div className="text-xs text-slate-500">خدمة عملاء</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800">تصفح التصنيفات</h2>
            <p className="text-slate-500 text-sm mt-1">اختر من بين تشكيلة واسعة من الأقسام</p>
          </div>
          <Link href="/products" className="text-primary-600 font-bold text-sm hover:underline">
            عرض الكل <i className="fa-solid fa-arrow-left mr-1"></i>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {allCategories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-800"> منتجات مميزة</h2>
              <p className="text-slate-500 text-sm mt-1">أفضل العروض المختارة لك</p>
            </div>
            <Link href="/products" className="text-primary-600 font-bold text-sm hover:underline">
              عرض الكل <i className="fa-solid fa-arrow-left mr-1"></i>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800">✨ وصل حديثاً</h2>
            <p className="text-slate-500 text-sm mt-1">أحدث المنتجات المضافة</p>
          </div>
          <Link href="/products" className="text-primary-600 font-bold text-sm hover:underline">
            عرض الكل <i className="fa-solid fa-arrow-left mr-1"></i>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {latestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-gradient-to-l from-primary-900 to-primary-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10">
            <svg viewBox="0 0 400 400" className="w-64 h-64">
              <circle cx="200" cy="200" r="150" fill="white" />
            </svg>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-black mb-4">هل أنت تاجر؟ انضم إلينا!</h2>
            <p className="text-sky-100 mb-6 text-lg">
              افتح متجرك الإلكتروني على سوقي إكسبريس وابدأ البيع لآلاف العملاء في جميع أنحاء الجزائر
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/login" className="bg-white text-primary-900 font-bold px-6 py-3 rounded-xl hover:bg-sky-100 transition">
                سجل كتاجر الآن
              </Link>
              <Link href="/resellers" className="bg-white/10 backdrop-blur-sm text-white font-bold px-6 py-3 rounded-xl hover:bg-white/20 transition border border-white/30">
                كن موزعاً
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-slate-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-3xl md:text-4xl font-black text-primary-600">10K+</div>
              <div className="text-slate-600 text-sm font-bold mt-1">منتج متوفر</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-3xl md:text-4xl font-black text-emerald-600">58</div>
              <div className="text-slate-600 text-sm font-bold mt-1">ولاية نوصل إليها</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-3xl md:text-4xl font-black text-amber-600">5K+</div>
              <div className="text-slate-600 text-sm font-bold mt-1">عميل سعيد</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-3xl md:text-4xl font-black text-pink-600">24/7</div>
              <div className="text-slate-600 text-sm font-bold mt-1">دعم فني</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
