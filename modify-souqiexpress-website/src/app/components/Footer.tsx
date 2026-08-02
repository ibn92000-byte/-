import Link from "next/link";
import {
  Store,
  Phone,
  Mail,
  MapPin,
  Globe,
  MessageCircle,
  Camera,
  Play,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] border-t border-slate-700 mt-auto">
      {/* Newsletter Section */}
      <div className="bg-[#1a365d] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">اشترك في نشرتنا البريدية</h3>
              <p className="text-slate-300 mt-1">احصل على أحدث العروض والتخفيضات</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="flex-1 md:w-80 bg-slate-800 border border-slate-600 rounded-r-xl px-5 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
              <button className="bg-[#3182ce] hover:bg-[#2b6cb0] text-white px-6 py-3 rounded-l-xl transition-colors font-medium">
                اشترك
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#2b6cb0] to-[#3182ce] rounded-xl flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold bg-gradient-to-l from-[#63b3ed] to-white bg-clip-text text-transparent">
                  SouqiExpress
                </h2>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              منصة سوقي إكسبريس هي وجهتك الأولى للتسوق الإلكتروني. نوفر لك أفضل المنتجات
              من أفضل المتاجر بأسعار تنافسية وشحن سريع.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-[#3182ce] rounded-lg flex items-center justify-center transition-colors">
                <Globe className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-[#3182ce] rounded-lg flex items-center justify-center transition-colors">
                <MessageCircle className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-[#3182ce] rounded-lg flex items-center justify-center transition-colors">
                <Camera className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 hover:bg-[#3182ce] rounded-lg flex items-center justify-center transition-colors">
                <Play className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">روابط سريعة</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-slate-400 hover:text-white transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-400 hover:text-white transition-colors">
                  جميع المنتجات
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  تواصل معنا
                </Link>
              </li>
              <li>
                <Link href="/stores" className="text-slate-400 hover:text-white transition-colors">
                  المتاجر
                </Link>
              </li>
              <li>
                <Link href="/become-seller" className="text-slate-400 hover:text-white transition-colors">
                  ابدأ البيع معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">خدمة العملاء</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/orders" className="text-slate-400 hover:text-white transition-colors">
                  تتبع طلبك
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-slate-400 hover:text-white transition-colors">
                  مركز المساعدة
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-400 hover:text-white transition-colors">
                  الأسئلة الشائعة
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-slate-400 hover:text-white transition-colors">
                  سياسة الشحن
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-slate-400 hover:text-white transition-colors">
                  سياسة الإرجاع
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">
                  سياسة الخصوصية
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#3182ce] shrink-0 mt-1" />
                <span className="text-slate-400">
                  الرياض، المملكة العربية السعودية
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#3182ce] shrink-0" />
                <span className="text-slate-400">920001234</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#3182ce] shrink-0" />
                <span className="text-slate-400">info@souqiexpress.com</span>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="text-sm font-medium text-white mb-3">طرق الدفع</h4>
              <div className="flex items-center gap-2">
                <div className="bg-slate-800 px-3 py-2 rounded-lg text-xs text-slate-400">
                  Visa
                </div>
                <div className="bg-slate-800 px-3 py-2 rounded-lg text-xs text-slate-400">
                  MasterCard
                </div>
                <div className="bg-slate-800 px-3 py-2 rounded-lg text-xs text-slate-400">
                  مدى
                </div>
                <div className="bg-slate-800 px-3 py-2 rounded-lg text-xs text-slate-400">
                  Apple Pay
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © 2024 SouqiExpress. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <Link href="/terms" className="hover:text-white transition-colors">
                الشروط والأحكام
              </Link>
              <span>|</span>
              <Link href="/privacy" className="hover:text-white transition-colors">
                سياسة الخصوصية
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
