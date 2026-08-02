"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Store,
  Settings,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  ChevronLeft,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Check,
  X,
  Search,
  Bell,
  Menu,
  XIcon,
  BarChart3,
} from "lucide-react";

const stats = [
  {
    title: "إجمالي المبيعات",
    value: "125,430 ر.س",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "الطلبات الجديدة",
    value: "156",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart,
  },
  {
    title: "المنتجات النشطة",
    value: "2,345",
    change: "+5.1%",
    trend: "up",
    icon: Package,
  },
  {
    title: "المتاجر المسجلة",
    value: "89",
    change: "+3.4%",
    trend: "up",
    icon: Store,
  },
];

const recentOrders = [
  { id: "ORD-001", customer: "محمد أحمد", total: 1250, status: "pending", date: "2024-01-15" },
  { id: "ORD-002", customer: "سارة علي", total: 890, status: "processing", date: "2024-01-15" },
  { id: "ORD-003", customer: "خالد العمري", total: 2340, status: "shipped", date: "2024-01-14" },
  { id: "ORD-004", customer: "فاطمة حسن", total: 560, status: "delivered", date: "2024-01-14" },
  { id: "ORD-005", customer: "أحمد سعيد", total: 1890, status: "pending", date: "2024-01-13" },
];

const pendingVendors = [
  { id: 1, name: "متجر التكنولوجيا", owner: "محمد سعيد", date: "2024-01-15" },
  { id: 2, name: "عالم الأجهزة", owner: "أحمد خالد", date: "2024-01-14" },
  { id: 3, name: "متجر الأزياء", owner: "سارة علي", date: "2024-01-13" },
];

const menuItems = [
  { icon: LayoutDashboard, label: "لوحة التحكم", href: "/admin" },
  { icon: Package, label: "المنتجات", href: "/admin/products" },
  { icon: ShoppingCart, label: "الطلبات", href: "/admin/orders" },
  { icon: Users, label: "المستخدمين", href: "/admin/users" },
  { icon: Store, label: "المتاجر", href: "/admin/stores" },
  { icon: BarChart3, label: "التقارير", href: "/admin/reports" },
  { icon: Settings, label: "الإعدادات", href: "/admin/settings" },
];

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-500/20 text-yellow-400",
      processing: "bg-blue-500/20 text-blue-400",
      shipped: "bg-purple-500/20 text-purple-400",
      delivered: "bg-green-500/20 text-green-400",
      cancelled: "bg-red-500/20 text-red-400",
    };
    return colors[status] || "bg-slate-500/20 text-slate-400";
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      pending: "قيد الانتظار",
      processing: "قيد المعالجة",
      shipped: "تم الشحن",
      delivered: "تم التوصيل",
      cancelled: "ملغي",
    };
    return texts[status] || status;
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 right-0 z-50 w-64 bg-[#1a365d] border-l border-slate-700 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0 lg:w-0 lg:overflow-hidden"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2b6cb0] to-[#3182ce] rounded-xl flex items-center justify-center">
              <Store className="w-6 h-6 text-white" />
            </div>
            <span className="text-lg font-bold text-white">Admin</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-slate-700 rounded-lg"
          >
            <XIcon className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeMenu === item.label
                  ? "bg-[#3182ce] text-white"
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
              onClick={() => setActiveMenu(item.label)}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-h-screen">
        {/* Top Bar */}
        <header className="bg-[#1a365d] border-b border-slate-700 px-4 py-3 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 hover:bg-slate-700 rounded-lg"
              >
                <Menu className="w-6 h-6 text-slate-300" />
              </button>
              <h1 className="text-xl font-bold text-white hidden sm:block">
                لوحة تحكم الإدارة
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <input
                  type="text"
                  placeholder="بحث..."
                  className="bg-slate-800 border border-slate-600 rounded-xl px-4 py-2 pr-10 text-white placeholder-slate-400 focus:outline-none focus:border-[#3182ce] w-64"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              </div>
              <button className="relative p-2 hover:bg-slate-700 rounded-lg">
                <Bell className="w-6 h-6 text-slate-300" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-[#2b6cb0] to-[#63b3ed] rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 md:p-6">
          {/* Welcome */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">مرحباً، المدير! 👋</h2>
            <p className="text-slate-400">إليك نظرة عامة على أداء المتجر</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#3182ce]/20 rounded-xl flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-[#3182ce]" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm ${
                      stat.trend === "up" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                <p className="text-slate-400 text-sm mt-1">{stat.title}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Orders */}
            <div className="lg:col-span-2 bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">الطلبات الأخيرة</h3>
                <Link
                  href="/admin/orders"
                  className="text-[#3182ce] hover:text-[#63b3ed] flex items-center gap-1 text-sm"
                >
                  عرض الكل
                  <ChevronLeft className="w-4 h-4" />
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left text-sm text-slate-400 pb-3 font-medium">
                        رقم الطلب
                      </th>
                      <th className="text-left text-sm text-slate-400 pb-3 font-medium">
                        العميل
                      </th>
                      <th className="text-left text-sm text-slate-400 pb-3 font-medium">
                        المبلغ
                      </th>
                      <th className="text-left text-sm text-slate-400 pb-3 font-medium">
                        الحالة
                      </th>
                      <th className="text-left text-sm text-slate-400 pb-3 font-medium">
                        الإجراءات
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-slate-700/50">
                        <td className="py-4 text-white font-medium">{order.id}</td>
                        <td className="py-4 text-slate-300">{order.customer}</td>
                        <td className="py-4 text-[#63b3ed] font-bold">
                          {order.total} ر.س
                        </td>
                        <td className="py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              order.status
                            )}`}
                          >
                            {getStatusText(order.status)}
                          </span>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                              <Eye className="w-4 h-4 text-slate-400" />
                            </button>
                            <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                              <Edit className="w-4 h-4 text-slate-400" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pending Vendors */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">بانتظار الموافقة</h3>
                <Link
                  href="/admin/vendors"
                  className="text-[#3182ce] hover:text-[#63b3ed] flex items-center gap-1 text-sm"
                >
                  عرض الكل
                  <ChevronLeft className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {pendingVendors.map((vendor) => (
                  <div
                    key={vendor.id}
                    className="bg-slate-700/50 rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-medium">{vendor.name}</h4>
                      <span className="text-xs text-slate-400">{vendor.date}</span>
                    </div>
                    <p className="text-slate-400 text-sm mb-3">{vendor.owner}</p>
                    <div className="flex items-center gap-2">
                      <button className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition-colors">
                        <Check className="w-4 h-4" />
                        قبول
                      </button>
                      <button className="flex-1 bg-red-600 hover:bg-red-500 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition-colors">
                        <X className="w-4 h-4" />
                        رفض
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
