import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "توثيق من أعمالنا في كشف تسربات المياه بالخرج بدون تكسير",
  description:
    "شاهد توثيق عملي من أعمالنا في كشف تسربات المياه بالخرج بالكاميرا الحرارية وضغط النيتروجين، وتحديد مكان التسريب وإصلاحه بدون تكسير عشوائي. اتصل بنا الآن.",
  alternates: {
    canonical: "https://www.amnkhaligi.com/water-leak-detection-case-study",
  },
};

export default function WaterLeakLandingPage() {
  const phoneNumber = "+966501206816";
  const whatsappLink =
    "https://wa.me/966501206816?text=" +
    encodeURIComponent(
      "السلام عليكم، أرغب في الاستفسار عن خدمة كشف تسربات المياه",
    );

  const steps = [
    {
      number: "01",
      title: "اكتشاف مكان التسريب",
      description:
        "فحص شامل لشبكات المياه والخزانات والأسطح باستخدام أحدث الأجهزة الإلكترونية والكاميرا الحرارية والنيتروجين لتحديد مصدر التسريب بدقة 100% دون تخمين.",
    },
    {
      number: "02",
      title: "الوصول إلى مكان التسريب بهدوء ودقة",
      description:
        "التعامل مع نقطة الخلل المحددة فقط باحترافية عالية وبدون إحداث فوضى أو تكسير عشوائي في الجدران والأرضيات.",
    },
    {
      number: "03",
      title: "معالجة المشكلة جذرياً",
      description:
        "إصلاح التمديدات التالفة أو تطبيق العزل المائي المناسب بأجود الخامات المعتمدة لضمان عدم عودة التسريب مرة أخرى.",
    },
    {
      number: "04",
      title: "إرجاع كل شيء كما كان بدقة وأمانة في العمل",
      description:
        "تسليم الموقع نظيفاً ومرتباً وإعادة التشطيبات إلى حالتها الأصلية بأعلى درجات الأمانة والإتقان مع اختبار الشبكة للتأكد من سلامتها.",
    },
  ];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 text-slate-900 font-sans"
    >
      {/* القسم الرئيسي (Hero Section) */}
      <section className="relative bg-[#07192d] text-white py-20 px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <span className="inline-block bg-[#0ea5e9]/20 text-[#38bdf8] border border-[#38bdf8]/30 px-4 py-1.5 rounded-full text-sm font-semibold">
            دراسة حالة واقعية • الخرج
          </span>

          <h1 className="text-3xl md:text-5xl font-extrabold text-[#f5c518] leading-tight">
            أبو عبدالله كلمنا وهو شايل هم التكسير: كيف كشفنا التسريب وعالجناه بدون فوضى؟
          </h1>

          <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
            تواصل معنا أبو عبدالله في الخرج بعد ما خاف من تكسير البيت والنتائج المؤقتة؛ فحصنا الشبكة بالكاميرا الحرارية وضغط النيتروجين، حددنا مكان التهريب بدقة، وعالجناه من جذوره مع إرجاع المكان كما كان.
          </p>

          {/* أزرار الاتصال المباشر */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href={`tel:${phoneNumber}`}
              className="bg-[#f5c518] hover:bg-yellow-400 text-[#07192d] font-bold text-lg px-8 py-4 rounded-full shadow-lg transition transform hover:-translate-y-0.5"
            >
              اتصل الآن: 6816 120 50 966+
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#16a34a] hover:bg-green-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg transition transform hover:-translate-y-0.5"
            >
              تواصل واتساب فوراً
            </a>
          </div>
        </div>
      </section>

      {/* قسم فيديو إثبات العمل */}
      <section className="py-12 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#07192d] mb-2">
            فيديو توثيقي من موقع العمل
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            شاهد خطوات فحص وتحديد مكان التسريب بدقة ومعالجته بدون تكسير عشوائي
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border-2 border-[#0ea5e9]/30 shadow-xl bg-black">
          <video
            src="/case-study.mp4"
            controls
            playsInline
            preload="metadata"
            className="w-full max-h-[550px] object-contain mx-auto"
          >
            متصفحك لا يدعم تشغيل الفيديو.
          </video>
        </div>
      </section>

      {/* قسم رأي العميل */}
      <section className="pb-14 px-4 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-l from-[#07192d] via-[#0ea5e9] to-[#07192d]" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#07192d] text-white flex items-center justify-center font-bold text-lg shrink-0">
                ع
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#07192d]">
                  أبو عبدالله — الخرج
                </h3>
                <p className="text-sm text-slate-500">
                  كشف وإصلاح تسرب مياه بدون تكسير • موقع العمل: الخرج
                </p>
              </div>
            </div>

            <div
              className="flex items-center gap-1 text-amber-400"
              aria-label="تقييم 5 من 5"
            >
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>

          <blockquote className="text-slate-700 text-base md:text-lg leading-relaxed bg-slate-50 p-5 rounded-xl border-r-4 border-[#0ea5e9]">
            &ldquo;والله كنت شايل هم التكسير والحوسة في البيت عندي بالخرج، لكن
            الشباب في شركة أساس الأمن الخليجي بيّض الله وجيههم؛ جو على الموعد
            وحددوا مكان التهريب بالجهاز بدقة عالية بدون ما يكسرون البيت، وصلحوا
            المشكلة من جذورها ورجعوا المكان نظيف كأنه ما صار شي. شغل أمانة وذمة
            وأنصح فيهم وبقوة.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* قسم خطوات تنفيذ الكشف والمعالجة */}
      <section className="max-w-5xl mx-auto py-16 px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-[#07192d] mb-3">
            خطوات تنفيذ كشف ومعالجة التسربات لدينا
          </h2>
          <p className="text-slate-600 text-lg">
            منهجية عمل واضحة تضمن لك حل المشكلة بأقل تدخل ممكن وأعلى جودة تنفيذ
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white p-7 rounded-2xl shadow-sm border border-slate-200/80 hover:border-[#0ea5e9] transition flex gap-5 items-start"
            >
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#07192d] text-[#f5c518] font-extrabold text-xl flex items-center justify-center shadow">
                {step.number}
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#07192d] mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* قسم علامات وجود تسرب مياه */}
      <section className="bg-white py-16 px-4 border-y border-slate-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[#07192d] mb-10">
            متى تحتاج إلى فحص كشف التسربات فوراً؟
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              "ارتفاع مفاجئ في فاتورة المياه",
              "رطوبة أو تقشر الدهانات في الجدران والأسقف",
              "ضعف دفع المياه أو عمل المضخة باستمرار",
              "تجمع مياه حول الخزان الأرضي أو الحوش",
            ].map((sign, index) => (
              <div
                key={index}
                className="bg-slate-50 p-5 rounded-xl border border-slate-200 font-semibold text-[#07192d]"
              >
                {sign}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* دعوة لاتخاذ إجراء ختامية (Bottom CTA) */}
      <section className="bg-[#07192d] text-white py-14 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold text-[#f5c518]">
            لا تترك التسريب يضر بمبناك — اطلب الفحص الآن
          </h2>
          <p className="text-slate-300 text-lg">
            فريقنا جاهز لخدمتك في جميع أحياء الخرج بأحدث الأجهزة وبضمان على
            الإصلاح.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href={`tel:${phoneNumber}`}
              className="bg-[#0ea5e9] hover:bg-sky-400 text-white font-bold px-8 py-3.5 rounded-full transition"
            >
              اتصال مباشر: 0501206816
            </a>
            <Link
              href="/"
              className="border border-slate-500 hover:border-white text-slate-200 hover:text-white font-semibold px-8 py-3.5 rounded-full transition"
            >
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: "إثباتات من أعمالنا: كشف وإصلاح تسربات المياه بالخرج بدون تكسير",
            description:
              "فيديو توثيقي من موقع العمل في الخرج يوضح خطوات فحص وتحديد مكان تسرب المياه بدقة عالية بدون تكسير عشوائي ومعالجته جذرياً بواسطة شركة أساس الأمن الخليجي.",
            thumbnailUrl: ["https://amnkhaligi.com/case-study-thumb.webp"],
            uploadDate: "2026-12-21T11:00:00+03:00",
            contentUrl: "https://amnkhaligi.com/case-study.mp4",
            embedUrl: "https://amnkhaligi.com/water-leak-detection-case-study",
            inLanguage: "ar",
            publisher: {
              "@type": "Organization",
              name: "شركة أساس الأمن الخليجي",
              url: "https://amnkhaligi.com",
            },
          }),
        }}
      />
    </main>
  );
}