"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowLeft,
  Truck,
  Tag,
  Shield,
  CreditCard,
} from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  store: string;
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "سماعات لاسلكية بلوتوث مع خاصية عزل الضوضاء",
      price: 299,
      quantity: 1,
      image: "🎧",
      store: "متجر التقنية",
    },
    {
      id: 2,
      name: "ساعة ذكية رياضية مع شاشة AMOLED",
      price: 599,
      quantity: 2,
      image: "⌚",
      store: "عالم الأجهزة",
    },
    {
      id: 3,
      name: "شاحن لاسلكي سريع بقوة 15 واط",
      price: 79,
      quantity: 1,
      image: "🔋",
      store: "متجر التقنية",
    },
  ]);
  const [couponCode, setCouponCode] = useState("");

  const updateQuantity = (id: number, delta: number) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 200 ? 0 : 25;
  const tax = subtotal * 0.15;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#0f172a] py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">سلة التسوق</h1>
            <p className="text-slate-400">
              {items.length} منتج في سلة التسوق
            </p>
          </div>

          {items.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4 md:p-6"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Image */}
                      <div className="w-full sm:w-32 h-32 bg-slate-700 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-5xl">{item.image}</span>
                      </div>

                      {/* Details */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm text-[#3182ce] mb-1">{item.store}</p>
                            <Link
                              href={`/product/${item.id}`}
                              className="text-white font-medium hover:text-[#3182ce] transition-colors line-clamp-2"
                            >
                              {item.name}
                            </Link>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 hover:bg-red-500/20 rounded-lg transition-colors shrink-0"
                          >
                            <Trash2 className="w-5 h-5 text-red-400" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          {/* Quantity */}
                          <div className="flex items-center bg-slate-700 rounded-xl">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-2 hover:bg-slate-600 rounded-r-xl transition-colors"
                            >
                              <Minus className="w-4 h-4 text-slate-400" />
                            </button>
                            <span className="w-10 text-center text-white font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-2 hover:bg-slate-600 rounded-l-xl transition-colors"
                            >
                              <Plus className="w-4 h-4 text-slate-400" />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-left">
                            <p className="text-xl font-bold text-[#63b3ed]">
                              {item.price * item.quantity} ر.س
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-sm text-slate-500">
                                {item.price} ر.س للواحدة
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Continue Shopping */}
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-[#3182ce] hover:text-[#63b3ed] transition-colors mt-4"
                >
                  <ShoppingBag className="w-5 h-5" />
                  متابعة التسوق
                </Link>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-white mb-6">ملخص الطلب</h2>

                  {/* Coupon */}
                  <div className="mb-6">
                    <label className="block text-sm text-slate-400 mb-2">
                      كود الخصم
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="أدخل كود الخصم"
                          className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 pr-10 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                        />
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      </div>
                      <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 rounded-xl transition-colors">
                        تطبيق
                      </button>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="space-y-4 mb-6 pb-6 border-b border-slate-700">
                    <div className="flex justify-between text-slate-400">
                      <span>المجموع الفرعي</span>
                      <span>{subtotal.toFixed(2)} ر.س</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>الشحن</span>
                      <span className={shipping === 0 ? "text-green-400" : ""}>
                        {shipping === 0 ? "مجاني" : `${shipping} ر.س`}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>الضريبة (15%)</span>
                      <span>{tax.toFixed(2)} ر.س</span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex justify-between text-white mb-6">
                    <span className="text-lg font-bold">الإجمالي</span>
                    <span className="text-2xl font-bold text-[#63b3ed]">
                      {total.toFixed(2)} ر.س
                    </span>
                  </div>

                  {/* Checkout Button */}
                  <Link
                    href="/checkout"
                    className="w-full bg-[#3182ce] hover:bg-[#2b6cb0] text-white py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                  >
                    إتمام الشراء
                    <ArrowLeft className="w-5 h-5" />
                  </Link>

                  {/* Free Shipping Notice */}
                  {shipping === 0 && (
                    <div className="mt-4 bg-green-500/20 border border-green-500/30 rounded-xl p-3 flex items-center gap-2">
                      <Truck className="w-5 h-5 text-green-400" />
                      <span className="text-sm text-green-400">
                        مبروك! تم تفعيل الشحن المجاني
                      </span>
                    </div>
                  )}

                  {/* Features */}
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Shield className="w-4 h-4 text-[#3182ce]" />
                      <span>دفع آمن ومضمون</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <CreditCard className="w-4 h-4 text-[#3182ce]" />
                      <span>طرق دفع متعددة</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Truck className="w-4 h-4 text-[#3182ce]" />
                      <span>توصيل سريع لجميع المناطق</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Empty Cart */
            <div className="text-center py-16">
              <div className="text-9xl mb-8 opacity-50">🛒</div>
              <h2 className="text-2xl font-bold text-white mb-4">
                سلة التسوق فارغة
              </h2>
              <p className="text-slate-400 mb-8">
                لم تضف أي منتجات إلى سلة التسوق بعد
              </p>
              <Link
                href="/products"
                className="bg-[#3182ce] hover:bg-[#2b6cb0] text-white px-8 py-4 rounded-xl font-bold transition-colors inline-flex items-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                ابدأ التسوق
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
