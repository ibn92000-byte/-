import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { Store, Target, Eye, Users, Award, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-l from-[#1a365d] to-[#0f172a] py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                عن SouqiExpress
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                منصة تسوق إلكتروني متكاملة تهدف لتقديم أفضل تجربة تسوق للمستخدمين
                في المملكة العربية السعودية
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 bg-[#0f172a]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">قصتنا</h2>
                <p className="text-slate-400 leading-relaxed mb-4">
                  تأسست SouqiExpress بهدف تقديم منصة تسوق إلكتروني متكاملة تلبي
                  احتياجات السوق السعودي. نسعى لتوفير تجربة تسوق سلسة وآمنة لكل
                  المستخدمين.
                </p>
                <p className="text-slate-400 leading-relaxed mb-4">
                  نعمل مع آلاف المتاجر والبائعين لتقديم منتجات متنوعة بأسعار
                  تنافسية مع خدمة توصيل سريعة لجميع مناطق المملكة.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  رؤيتنا هي أن نصبح الوجهة الأولى للتسوق الإلكتروني في المنطقة،
                  من خلال الابتكار المستمر وتقديم أفضل الخدمات لعملائنا وشركائنا.
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#1a365d] to-[#0f172a] rounded-3xl p-12 text-center border border-slate-700">
                <div className="text-9xl mb-4">🚀</div>
                <h3 className="text-2xl font-bold text-white mb-2">منذ 2024</h3>
                <p className="text-slate-400">نطمح للأفضل دائماً</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-[#0f172a] border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              قيمنا
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: "الجودة",
                  description: "نلتزم بأعلى معايير الجودة في جميع خدماتنا ومنتجاتنا",
                },
                {
                  icon: Heart,
                  title: "العملاء أولاً",
                  description: "نضع عملاءنا في صميم اهتماماتنا ونسعى لتجاوز توقعاتهم",
                },
                {
                  icon: Award,
                  title: "الابتكار",
                  description: "نسعى دائماً للابتكار وتقديم حلول مبتكرة لتحديات التجارة",
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 text-center"
                >
                  <div className="w-16 h-16 bg-[#3182ce]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-[#3182ce]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-slate-400">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gradient-to-l from-[#1a365d] to-[#0f172a]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "+50K", label: "منتج متوفر" },
                { value: "+10K", label: "متجر مسجل" },
                { value: "+100K", label: "عميل سعيد" },
                { value: "+250K", label: "طلب تم توصيله" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </p>
                  <p className="text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-[#0f172a]">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              فريقنا
            </h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { name: "محمد أحمد", role: "الرئيس التنفيذي" },
                { name: "سارة علي", role: "مديرة التسويق" },
                { name: "خالد العمري", role: "مدير التقنية" },
                { name: "فاطمة حسن", role: "مديرة خدمة العملاء" },
              ].map((member, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-center"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-[#2b6cb0] to-[#63b3ed] rounded-full flex items-center justify-center mx-auto mb-4 text-4xl text-white font-bold">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="text-lg font-bold text-white">{member.name}</h3>
                  <p className="text-slate-400 text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
