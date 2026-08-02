"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import {
  CreditCard,
  Wallet,
  Truck,
  MapPin,
  Lock,
  Check,
  ChevronLeft,
  Banknote,
} from "lucide-react";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const cartItems = [
    { name: "سماعات لاسلكية بلوتوث", price: 299, quantity: 1 },
    { name: "ساعة ذكية رياضية", price: 599, quantity: 2 },
  ];

  const subtotal = 898;
  const shipping = 0;
  const tax = subtotal * 0.15;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#0f172a] py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-4">
              {[
                { num: 1, label: "العنوان" },
                { num: 2, label: "الدفع" },
                { num: 3, label: "المراجعة" },
              ].map((s, i) => (
                <div key={s.num} className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        step >= s.num
                          ? "bg-[#3182ce] text-white"
                          : "bg-slate-700 text-slate-400"
                      }`}
                    >
                      {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                    </div>
                    <span
                      className={`hidden sm:block ${
                        step >= s.num ? "text-white" : "text-slate-400"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < 2 && (
                    <div
                      className={`w-16 h-1 rounded ${
                        step > s.num ? "bg-[#3182ce]" : "bg-slate-700"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Step 1: Shipping Address */}
              {step === 1 && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <MapPin className="w-6 h-6 text-[#3182ce]" />
                    <h2 className="text-xl font-bold text-white">عنوان الشحن</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm text-slate-400 mb-2">
                        الاسم الكامل
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                        placeholder="محمد أحمد العلي"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm text-slate-400 mb-2">
                        رقم الجوال
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                        placeholder="05XXXXXXXX"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm text-slate-400 mb-2">
                        العنوان التفصيلي
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                        placeholder="حي، شارع، رقم المبنى"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">المدينة</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                        placeholder="الرياض"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 mb-2">المنطقة</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                        placeholder="منطقة الرياض"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm text-slate-400 mb-2">
                        ملاحظات إضافية (اختياري)
                      </label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={3}
                        className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce] resize-none"
                        placeholder="ملاحظات للتوصيل..."
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setStep(2)}
                    className="mt-6 w-full bg-[#3182ce] hover:bg-[#2b6cb0] text-white py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                  >
                    متابعة للدفع
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                </div>
              )}

              {/* Step 2: Payment Method */}
              {step === 2 && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <CreditCard className="w-6 h-6 text-[#3182ce]" />
                    <h2 className="text-xl font-bold text-white">طريقة الدفع</h2>
                  </div>

                  <div className="space-y-4 mb-6">
                    {/* Credit Card */}
                    <label
                      className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                        paymentMethod === "card"
                          ? "bg-[#3182ce]/10 border-[#3182ce]"
                          : "bg-slate-700/50 border-slate-600 hover:border-slate-500"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                        className="w-5 h-5 text-[#3182ce]"
                      />
                      <CreditCard className="w-6 h-6 text-slate-400" />
                      <div>
                        <p className="text-white font-medium">بطاقة ائتمان/خصم</p>
                        <p className="text-sm text-slate-400">Visa, MasterCard, مدى</p>
                      </div>
                    </label>

                    {/* Apple Pay */}
                    <label
                      className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                        paymentMethod === "apple"
                          ? "bg-[#3182ce]/10 border-[#3182ce]"
                          : "bg-slate-700/50 border-slate-600 hover:border-slate-500"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="apple"
                        checked={paymentMethod === "apple"}
                        onChange={() => setPaymentMethod("apple")}
                        className="w-5 h-5 text-[#3182ce]"
                      />
                      <span className="text-2xl">🍎</span>
                      <div>
                        <p className="text-white font-medium">Apple Pay</p>
                        <p className="text-sm text-slate-400">ادفع بسهولة عبر Apple Pay</p>
                      </div>
                    </label>

                    {/* Cash on Delivery */}
                    <label
                      className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                        paymentMethod === "cash"
                          ? "bg-[#3182ce]/10 border-[#3182ce]"
                          : "bg-slate-700/50 border-slate-600 hover:border-slate-500"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="cash"
                        checked={paymentMethod === "cash"}
                        onChange={() => setPaymentMethod("cash")}
                        className="w-5 h-5 text-[#3182ce]"
                      />
                      <Banknote className="w-6 h-6 text-slate-400" />
                      <div>
                        <p className="text-white font-medium">الدفع عند الاستلام</p>
                        <p className="text-sm text-slate-400">ادفع نقداً عند استلام الطلب</p>
                      </div>
                    </label>

                    {/* Wallet */}
                    <label
                      className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                        paymentMethod === "wallet"
                          ? "bg-[#3182ce]/10 border-[#3182ce]"
                          : "bg-slate-700/50 border-slate-600 hover:border-slate-500"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="wallet"
                        checked={paymentMethod === "wallet"}
                        onChange={() => setPaymentMethod("wallet")}
                        className="w-5 h-5 text-[#3182ce]"
                      />
                      <Wallet className="w-6 h-6 text-slate-400" />
                      <div>
                        <p className="text-white font-medium">محفظة إلكترونية</p>
                        <p className="text-sm text-slate-400">STC Pay, PayPal</p>
                      </div>
                    </label>
                  </div>

                  {/* Card Details (if card selected) */}
                  {paymentMethod === "card" && (
                    <div className="bg-slate-700/50 rounded-xl p-4 mb-6 space-y-4">
                      <div>
                        <label className="block text-sm text-slate-400 mb-2">
                          رقم البطاقة
                        </label>
                        <input
                          type="text"
                          className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                          placeholder="XXXX XXXX XXXX XXXX"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-slate-400 mb-2">
                            تاريخ الانتهاء
                          </label>
                          <input
                            type="text"
                            className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-slate-400 mb-2">
                            CVV
                          </label>
                          <input
                            type="text"
                            className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce]"
                            placeholder="XXX"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button
                      onClick={() => setStep(1)}
                      className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-4 rounded-xl font-bold transition-colors"
                    >
                      السابق
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="flex-1 bg-[#3182ce] hover:bg-[#2b6cb0] text-white py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                    >
                      مراجعة الطلب
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Check className="w-6 h-6 text-[#3182ce]" />
                    <h2 className="text-xl font-bold text-white">مراجعة الطلب</h2>
                  </div>

                  {/* Address Summary */}
                  <div className="bg-slate-700/50 rounded-xl p-4 mb-4">
                    <h3 className="text-white font-medium mb-2">عنوان الشحن</h3>
                    <p className="text-slate-400 text-sm">
                      {formData.fullName || "محمد أحمد"} | {formData.phone || "05XXXXXXXX"}
                    </p>
                    <p className="text-slate-400 text-sm">
                      {formData.address || "حي النزهة، ششارع الأمير سلطان"}
                      {", "}
                      {formData.city || "الرياض"}
                    </p>
                  </div>

                  {/* Payment Summary */}
                  <div className="bg-slate-700/50 rounded-xl p-4 mb-4">
                    <h3 className="text-white font-medium mb-2">طريقة الدفع</h3>
                    <p className="text-slate-400 text-sm">
                      {paymentMethod === "card" && "بطاقة ائتمان/خصم"}
                      {paymentMethod === "apple" && "Apple Pay"}
                      {paymentMethod === "cash" && "الدفع عند الاستلام"}
                      {paymentMethod === "wallet" && "محفظة إلكترونية"}
                    </p>
                  </div>

                  {/* Items */}
                  <div className="bg-slate-700/50 rounded-xl p-4 mb-6">
                    <h3 className="text-white font-medium mb-3">المنتجات</h3>
                    <div className="space-y-3">
                      {cartItems.map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between text-sm text-slate-400"
                        >
                          <span>
                            {item.name} × {item.quantity}
                          </span>
                          <span className="text-white">{item.price * item.quantity} ر.س</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setStep(2)}
                      className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-4 rounded-xl font-bold transition-colors"
                    >
                      السابق
                    </button>
                    <Link
                      href="/orders/confirmation"
                      className="flex-1 bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                    >
                      <Lock className="w-5 h-5" />
                      تأكيد الطلب
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 sticky top-24">
                <h2 className="text-xl font-bold text-white mb-6">ملخص الطلب</h2>

                {/* Items */}
                <div className="space-y-3 mb-6 pb-6 border-b border-slate-700">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm truncate flex-1 ml-2">
                        {item.name}
                      </span>
                      <span className="text-white text-sm">
                        {item.price * item.quantity} ر.س
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 mb-6 pb-6 border-b border-slate-700">
                  <div className="flex justify-between text-slate-400">
                    <span>المجموع الفرعي</span>
                    <span>{subtotal} ر.س</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>الشحن</span>
                    <span className="text-green-400">مجاني</span>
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

                {/* Trust Badges */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Lock className="w-4 h-4 text-green-400" />
                    <span>تشفير SSL لحماية بياناتك</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Truck className="w-4 h-4 text-[#3182ce]" />
                    <span>توصيل آمن لباب بيتك</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
