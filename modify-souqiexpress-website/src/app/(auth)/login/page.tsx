"use client";

import { useState } from "react";
import Link from "next/link";
import { Store, Eye, EyeOff, Mail, Lock, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Login logic will be added here
    console.log("Login:", { email, password });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2b6cb0] to-[#3182ce] rounded-xl flex items-center justify-center shadow-lg">
              <Store className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-l from-[#63b3ed] to-white bg-clip-text text-transparent">
                SouqiExpress
              </h1>
              <p className="text-xs text-slate-400">سوقي إكسبريس</p>
            </div>
          </Link>

          {/* Welcome */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">مرحباً بعودتك!</h2>
            <p className="text-slate-400">سجل دخولك للمتابعة إلى حسابك</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-600 rounded-xl px-5 py-4 pr-12 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce] focus:ring-2 focus:ring-[#3182ce]/20 transition-all"
                  placeholder="example@email.com"
                  required
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-600 rounded-xl px-5 py-4 pr-12 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce] focus:ring-2 focus:ring-[#3182ce]/20 transition-all"
                  placeholder="••••••••"
                  required
                />
                <Lock className="absolute left-12 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 bg-slate-800 border-slate-600 rounded text-[#3182ce] focus:ring-[#3182ce]"
                />
                <span className="text-sm text-slate-300">تذكرني</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-[#3182ce] hover:text-[#63b3ed] transition-colors">
                نسيت كلمة المرور؟
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-[#3182ce] hover:bg-[#2b6cb0] text-white py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
            >
              تسجيل الدخول
              <ArrowLeft className="w-5 h-5" />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-slate-700" />
            <span className="text-slate-500 text-sm">أو</span>
            <div className="flex-1 h-px bg-slate-700" />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-slate-800 border border-slate-700 text-white py-3 rounded-xl font-medium hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
              <span className="text-xl">🔵</span>
              Google
            </button>
            <button className="bg-slate-800 border border-slate-700 text-white py-3 rounded-xl font-medium hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
              <span className="text-xl">🍎</span>
              Apple
            </button>
          </div>

          {/* Register Link */}
          <p className="text-center mt-8 text-slate-400">
            ليس لديك حساب؟{" "}
            <Link href="/register" className="text-[#3182ce] hover:text-[#63b3ed] font-medium transition-colors">
              إنشاء حساب جديد
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image/Pattern */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-bl from-[#1a365d] to-[#0f172a] items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#63b3ed] rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-[#3182ce] rounded-full blur-3xl" />
        </div>
        <div className="relative text-center">
          <div className="text-9xl mb-8">🛒</div>
          <h2 className="text-3xl font-bold text-white mb-4">تسوق بسهولة</h2>
          <p className="text-slate-300 max-w-sm">
            آلاف المنتجات من أفضل المتاجر بأسعار تنافسية وشحن سريع
          </p>
        </div>
      </div>
    </div>
  );
}
