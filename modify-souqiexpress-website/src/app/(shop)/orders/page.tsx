"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import {
  Package,
  Truck,
  Check,
  Clock,
  X,
  Eye,
  ChevronDown,
  Search,
  Filter,
} from "lucide-react";

const orders = [
  {
    id: "ORD-2024-001",
    date: "2024-01-15",
    status: "delivered",
    total: 1250,
    items: [
      { name: "سماعات لاسلكية بلوتوث", quantity: 1, price: 299 },
      { name: "ساعة ذكية رياضية", quantity: 1, price: 599 },
    ],
  },
  {
    id: "ORD-2024-002",
    date: "2024-01-14",
    status: "shipped",
    total: 890,
    items: [{ name: "شاحن لاسلكي سريع", quantity: 2, price: 79 }],
  },
  {
    id: "ORD-2024-003",
    date: "2024-01-13",
    status: "processing",
    total: 2340,
    items: [{ name: "لوحة مفاتيح ميكانيكية", quantity: 1, price: 249 }],
  },
  {
    id: "ORD-2024-004",
    date: "2024-01-12",
    status: "pending",
    total: 450,
    items: [{ name: "ماوس لاسلكي ergonomic", quantity: 3, price: 99 }],
  },
  {
    id: "ORD-2024-005",
    date: "2024-01-10",
    status: "cancelled",
    total: 189,
    items: [{ name: "سماعة بلوتوث متحركة", quantity: 1, price: 189 }],
  },
];

export default function OrdersPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const filteredOrders =
    statusFilter === "all"
      ? orders
      : orders.filter((order) => order.status === statusFilter);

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

  const getStatusIcon = (status: string) => {
    const icons: Record<string, typeof Clock> = {
      pending: Clock,
      processing: Package,
      shipped: Truck,
      delivered: Check,
      cancelled: X,
    };
    return icons[status] || Clock;
  };

  const statusCounts = {
    all: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    processing: orders.filter((o) => o.status === "processing").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-[#0f172a] py-8">
        <div className="max-w-5xl mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">طلباتي</h1>
            <p className="text-slate-400">تتبع وإدارة طلباتك</p>
          </div>

          {/* Status Tabs */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4 mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {[
                { key: "all", label: "الكل" },
                { key: "pending", label: "قيد الانتظار" },
                { key: "processing", label: "قيد المعالجة" },
                { key: "shipped", label: "تم الشحن" },
                { key: "delivered", label: "تم التوصيل" },
                { key: "cancelled", label: "ملغي" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setStatusFilter(tab.key)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                    statusFilter === tab.key
                      ? "bg-[#3182ce] text-white"
                      : "bg-slate-700 text-slate-400 hover:text-white"
                  }`}
                >
                  {tab.label} ({statusCounts[tab.key as keyof typeof statusCounts]})
                </button>
              ))}
            </div>
          </div>

          {/* Orders List */}
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const StatusIcon = getStatusIcon(order.status);
              const isExpanded = expandedOrder === order.id;

              return (
                <div
                  key={order.id}
                  className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="p-4 md:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${getStatusColor(
                            order.status
                          )}`}
                        >
                          <StatusIcon className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-white font-bold">{order.id}</h3>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                order.status
                              )}`}
                            >
                              {getStatusText(order.status)}
                            </span>
                          </div>
                          <p className="text-slate-400 text-sm mt-1">
                            {order.date} • {order.items.length} منتجات
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-xl font-bold text-[#63b3ed]">
                          {order.total} ر.س
                        </span>
                        <button
                          onClick={() =>
                            setExpandedOrder(isExpanded ? null : order.id)
                          }
                          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                        >
                          <ChevronDown
                            className={`w-5 h-5 text-slate-400 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Order Details (Expanded) */}
                  {isExpanded && (
                    <div className="border-t border-slate-700 p-4 md:p-6 bg-slate-800/30">
                      {/* Order Progress */}
                      {order.status !== "cancelled" && (
                        <div className="mb-6">
                          <div className="flex items-center justify-between">
                            {["pending", "processing", "shipped", "delivered"].map(
                              (status, index) => {
                                const isCompleted =
                                  ["pending", "processing", "shipped", "delivered"].indexOf(
                                    order.status
                                  ) >= index;
                                return (
                                  <div
                                    key={status}
                                    className="flex flex-col items-center flex-1"
                                  >
                                    <div
                                      className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                                        isCompleted
                                          ? "bg-[#3182ce] text-white"
                                          : "bg-slate-700 text-slate-500"
                                      }`}
                                    >
                                      {isCompleted ? (
                                        <Check className="w-4 h-4" />
                                      ) : (
                                        <span className="text-xs">{index + 1}</span>
                                      )}
                                    </div>
                                    <span className="text-xs text-slate-400 text-center">
                                      {getStatusText(status)}
                                    </span>
                                  </div>
                                );
                              }
                            )}
                          </div>
                          <div className="flex mt-[-32px] mb-8 px-4">
                            {[0, 1, 2].map((index) => (
                              <div
                                key={index}
                                className="flex-1 h-1 mx-1"
                                style={{
                                  backgroundColor:
                                    ["pending", "processing", "shipped", "delivered"].indexOf(
                                      order.status
                                    ) >= index + 1
                                      ? "#3182ce"
                                      : "#334155",
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Items */}
                      <div className="space-y-3 mb-6">
                        {order.items.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-4 bg-slate-700/50 rounded-xl p-3"
                          >
                            <div className="w-14 h-14 bg-slate-600 rounded-lg flex items-center justify-center text-2xl">
                              📦
                            </div>
                            <div className="flex-1">
                              <p className="text-white font-medium">{item.name}</p>
                              <p className="text-slate-400 text-sm">
                                الكمية: {item.quantity}
                              </p>
                            </div>
                            <p className="text-[#63b3ed] font-bold">
                              {item.price * item.quantity} ر.س
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href={`/orders/${order.id}`}
                          className="bg-[#3182ce] hover:bg-[#2b6cb0] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          تفاصيل الطلب
                        </Link>
                        {order.status === "delivered" && (
                          <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors">
                            <Package className="w-4 h-4" />
                            إعادة الطلب
                          </button>
                        )}
                        {order.status === "pending" && (
                          <button className="bg-red-600/20 hover:bg-red-600/30 text-red-400 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors">
                            <X className="w-4 h-4" />
                            إلغاء الطلب
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredOrders.length === 0 && (
            <div className="text-center py-16">
              <div className="text-9xl mb-8 opacity-50">📦</div>
              <h2 className="text-2xl font-bold text-white mb-4">لا توجد طلبات</h2>
              <p className="text-slate-400 mb-8">
                لم تقم بأي طلبات في هذه الفئة بعد
              </p>
              <Link
                href="/products"
                className="bg-[#3182ce] hover:bg-[#2b6cb0] text-white px-8 py-4 rounded-xl font-bold transition-colors inline-flex items-center gap-2"
              >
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
