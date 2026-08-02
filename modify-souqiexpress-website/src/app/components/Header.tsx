"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  Store,
  Package,
  Settings,
  LogOut,
  Heart,
} from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const categories = [
    { name: "إلكترونيات", slug: "electronics" },
    { name: "أزياء", slug: "fashion" },
    { name: "منزل وحديقة", slug: "home-garden" },
    { name: "رياضة", slug: "sports" },
    { name: "جمال وصحة", slug: "beauty" },
    { name: "ألعاب", slug: "gaming" },
  ];

  return (
    <header className="bg-[#0f172a] border-b border-slate-700 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#1a365d] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span>🚚 شحن مجاني للطلبات فوق 200 ر.س</span>
            <span className="hidden sm:inline">📞 خدمة العملاء: 920001234</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-blue-300">من نحن</Link>
            <Link href="/contact" className="hover:text-blue-300">تواصل معنا</Link>
            <Link href="/help" className="hover:text-blue-300">المساعدة</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2b6cb0] to-[#3182ce] rounded-xl flex items-center justify-center shadow-lg">
              <Store className="w-7 h-7 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold bg-gradient-to-l from-[#63b3ed] to-white bg-clip-text text-transparent">
                SouqiExpress
              </h1>
              <p className="text-[10px] text-slate-400 -mt-1">سوقي إكسبريس</p>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="ابحث عن منتجات، متاجر، فئات..."
                className="w-full bg-slate-800 border border-slate-600 rounded-xl px-5 py-3 pr-12 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#3182ce] p-2 rounded-lg hover:bg-[#2b6cb0] transition-colors">
                <Search className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Mobile Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="md:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <Search className="w-6 h-6 text-slate-300" />
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors relative"
            >
              <Heart className="w-6 h-6 text-slate-300" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors relative"
            >
              <ShoppingCart className="w-6 h-6 text-slate-300" />
              <span className="absolute -top-1 -right-1 bg-[#3182ce] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-2 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#2b6cb0] to-[#63b3ed] rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="hidden lg:block text-sm text-slate-300">حسابي</span>
              </button>

              {/* Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-xl py-2 z-50">
                  <div className="px-4 py-3 border-b border-slate-700">
                    <p className="text-white font-medium">مرحباً بك!</p>
                    <p className="text-slate-400 text-sm">تسجيل الدخول للمتابعة</p>
                  </div>
                  <Link
                    href="/login"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-700 transition-colors text-slate-300"
                  >
                    <User className="w-5 h-5" />
                    <span>تسجيل الدخول</span>
                  </Link>
                  <Link
                    href="/register"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-700 transition-colors text-slate-300"
                  >
                    <User className="w-5 h-5" />
                    <span>إنشاء حساب</span>
                  </Link>
                  <hr className="border-slate-700 my-2" />
                  <Link
                    href="/orders"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-700 transition-colors text-slate-300"
                  >
                    <Package className="w-5 h-5" />
                    <span>طلباتي</span>
                  </Link>
                  <Link
                    href="/merchant"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-700 transition-colors text-slate-300"
                  >
                    <Store className="w-5 h-5" />
                    <span>لوحة التاجر</span>
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-700 transition-colors text-slate-300"
                  >
                    <Settings className="w-5 h-5" />
                    <span>الإعدادات</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-slate-300" />
              ) : (
                <Menu className="w-6 h-6 text-slate-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {isSearchOpen && (
          <div className="md:hidden mt-4">
            <div className="relative">
              <input
                type="text"
                placeholder="ابحث عن منتجات..."
                className="w-full bg-slate-800 border border-slate-600 rounded-xl px-5 py-3 pr-12 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
              <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#3182ce] p-2 rounded-lg">
                <Search className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Categories Navigation */}
      <nav className="bg-slate-800/50 border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="hidden lg:flex items-center gap-1 overflow-x-auto py-2">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/products"
                className="px-4 py-2 text-sm text-blue-400 hover:text-blue-300 hover:bg-slate-700 rounded-lg transition-colors"
              >
                جميع المنتجات
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-slate-800 border-t border-slate-700">
          <div className="px-4 py-4 space-y-2">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="block px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg"
              >
                {cat.name}
              </Link>
            ))}
            <hr className="border-slate-700" />
            <Link href="/login" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg">
              تسجيل الدخول
            </Link>
            <Link href="/register" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg">
              إنشاء حساب
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
