import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  CheckCircle2,
  ShieldCheck,
  Quote,
  ArrowRight,
  Droplets,
  Sparkles,
  Wrench,
  Layers,
  Award,
} from "lucide-react";

export const metadata: Metadata = {
  title: "أبو عمار أنقذ سطحه قبل المطر! | عزل أسطح أسمنتي وأكرلك",
  description:
    "شاهد كيف عالجنا سطح أبو عمار بعد تشقق العزل القديم بالكامل: إزالة، صنفرة، جروت، و3 وجوه عزل أسمنتي وأكرلك مطاطي بأعلى جودة. اتصل الآن: 0501206816",
};

const videoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "أبو عمار أنقذ سطحه قبل المطر! | عزل أسطح أسمنتي وأكرلك",
  description:
    "تم إزالة العزل الرول الأسود التالف بالكامل وتم التنظيف بالصنفرة عن طريق الصاروخ وغسيل السطح بضغط المياه وتسكير الفتحات والتشققات بمادة الجروت مخصصة للشقوق وعزل ثلاث وجوه عزل أسمنتي مع طبقة الشاش ووضع وجه أخير أكرلك مطاطي.",
  thumbnailUrl: ["https://amnkhaligi.com/images/roof-video-poster.webp"],
  uploadDate: "2026-12-24T00:00:00+03:00",
  duration: "PT1M41S",
  contentUrl: "https://amnkhaligi.com/abu-ammar-roof.mp4",
  embedUrl: "https://amnkhaligi.com/proofs/abu-ammar-roof",
  publisher: {
    "@type": "Organization",
    name: "شركة أساس الأمن الخليجي",
    url: "https://amnkhaligi.com",
    telephone: "+966501206816",
  },
};

const executionSteps = [
  {
    id: 1,
    title: "إزالة العزل القديم بالكامل",
    desc: "تكسير وإزالة كافة طبقات الرول الأسود التالفة والمتشققة.",
  },
  {
    id: 2,
    title: "كشف الشروخ قبل العزل",
    desc: "فحص دقيق للخرسانة وتحديد أماكن التمدد والتشققات المخفية.",
  },
  {
    id: 3,
    title: "إزالة العزل التالف من جذوره",
    desc: "ضمان عدم بقاء أي بقايا ضعيفة تؤثر على تماسك العزل الجديد.",
  },
  {
    id: 4,
    title: "إزالة كل الشوائب والأتربة",
    desc: "تنظيف شامل للسطح لضمان التصاق قوي ومستدام للمواد.",
  },
  {
    id: 5,
    title: "تنعيم السطح بالصاروخ",
    desc: "صنفرة الخرسانة لتسوية النتوءات وضمان الالتصاق بقوة.",
  },
  {
    id: 6,
    title: "غسيل عميق للسطح",
    desc: "غسيل بضغط المياه العالي لفتح المسام وإزالة الغبار الدقيق.",
  },
  {
    id: 7,
    title: "تنظيف الشروخ",
    desc: "توسيع وتنظيف الشقوق لضمان معالجة قوية وعميقة.",
  },
  {
    id: 8,
    title: "سد الشروخ بمادة الجروت",
    desc: "تسكير الفتحات والتشققات بمادة الجروت المخصصة لمنع تسريب المياه.",
  },
  {
    id: 9,
    title: "البوند سر تماسك الأسمنت",
    desc: "تأسيس السطح بمادة البوند لربط الطبقات الأسمنتية بقوة فائقة.",
  },
  {
    id: 10,
    title: "تقفيل الزوايا",
    desc: "عمل وزرة وتقوية كافة الزوايا والالتقاءات الحساسة.",
  },
  {
    id: 11,
    title: "وضع طبقة أسمنتية متجانسة",
    desc: "فرد الوجه الأول من العزل الأسمنتي مع تثبيت طبقة الشاش المقوى.",
  },
  {
    id: 12,
    title: "وضع طبقة عزل أسمنتي إضافية",
    desc: "تطبيق الوجه الثاني والثالث لتكوين درع عازل متكامل.",
  },
  {
    id: 13,
    title: "العزل الأبيض (أكرلك مطاطي)",
    desc: "بعد جفاف الأسمنت تماماً نبدأ بالوجه الأخير لعكس الحرارة وحماية أقوى.",
  },
  {
    id: 14,
    title: "العمل بأعلى الخامات بالسوق",
    desc: "نستخدم مواد معتمدة ومضمونة تتحمل أقسى الظروف المناخية بالخرج والمملكة.",
  },
];

export default function AbuAmmarRoofPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#080d1a] text-white font-sans selection:bg-[#eab308] selection:text-[#080d1a]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />
      {/* 1. Hero Section (Hook) */}
      <section className="relative overflow-hidden border-b border-cyan-500/20 pt-24 pb-16 lg:pt-32 lg:pb-24">
        {/* Glow background matching brand identity */}
        <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl" />

        <div className="container relative mx-auto max-w-6xl px-4 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-300">
            <ShieldCheck className="h-4 w-4" />
            <span>إثباتات من أعمالنا | شركة أساس الأمن الخليجي</span>
          </div>

          <h1 className="mx-auto max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#eab308] sm:text-5xl lg:text-6xl">
            أبو عمار كلمنا إن العزل القديم اتشقق وبدأ يسرب...
            <span className="mt-3 block text-white">
              شوف كيف حولنا سطحه لدرع ضد المطر والحرارة!
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            لما يكون العزل القديم تالف، الحل مو ترقيع فوقه! فريقنا في أساس الأمن
            الخليجي استلم سطح أبو عمار وبدأنا من الصفر: إزالة كاملة، معالجة
            جذرية، وأقوى نظام عزل أسمنتي وأكرلك مطاطي بدون أي تكسير عشوائي.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:0501206816"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#eab308] px-8 py-4 text-lg font-bold text-[#080d1a] shadow-lg shadow-yellow-500/20 transition hover:bg-yellow-400 sm:w-auto"
            >
              <Phone className="h-5 w-5" />
              <span>تواصل معنا الآن: 0501206816</span>
            </a>

            <a
              href="#video-proof"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-400/60 bg-cyan-500/10 px-8 py-4 text-lg font-semibold text-cyan-300 transition hover:bg-cyan-500/20 sm:w-auto"
            >
              <span>شاهد فيديو التنفيذ</span>
              <ArrowRight className="h-5 w-5 rotate-180" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Video Proof Section (9:16 Vertical Video) */}
      <section id="video-proof" className="py-16 lg:py-24">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-4xl">
              التوثيق الكامل من{" "}
              <span className="text-[#eab308]">أرض الواقع</span>
            </h2>
            <p className="mt-3 text-gray-400">
              شاهد جودة التنفيذ خطوة بخطوة قبل وبعد العزل
            </p>
          </div>

          <div className="mx-auto flex max-w-md flex-col items-center">
            {/* 9:16 Container */}
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border-2 border-cyan-500/40 bg-[#0f172a] shadow-2xl shadow-cyan-500/10">
              <video
                className="h-full w-full object-cover"
                controls
                playsInline
                preload="metadata"
                poster="/images/roof-video-poster.jpg"
              >
                <source src="/abu-ammar-roof.mp4" type="video/mp4" /> متصفحك لا
                يدعم تشغيل الفيديو.
              </video>
            </div>

            {/* Video Description */}
            <div className="mt-6 w-full rounded-2xl border border-yellow-500/25 bg-[#0f172a]/90 p-6 text-center shadow-lg">
              <div className="mb-3 flex justify-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-500/15 px-3 py-1 text-xs font-semibold text-[#eab308]">
                  <Sparkles className="h-3.5 w-3.5" />
                  تفاصيل العمل المنفذ
                </span>
              </div>
              <p className="text-base leading-8 text-gray-200 sm:text-lg">
                &quot;تم إزالة العزل الرول الأسود التالف بالكامل وتم التنظيف
                بالصنفرة عن طريق الصاروخ وغسيل السطح بضغط المياه وتسكير الفتحات
                والتشققات بمادة الجروت مخصصة للشقوق وعزل ثلاث وجوه عزل أسمنتي مع
                طبقة الشاش ووضع وجه أخير أكرلك مطاطي.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Testimonial Section (Saudi Dialect) */}
      <section className="border-y border-cyan-500/15 bg-[#0b1224] py-16 lg:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="relative rounded-3xl border border-cyan-400/25 bg-gradient-to-b from-[#111c36] to-[#0b1224] p-8 shadow-xl sm:p-12">
            <Quote className="absolute top-6 left-6 h-12 w-12 text-yellow-500/20" />

            <div className="mb-4 flex items-center gap-1 text-[#eab308]">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-xl">
                  ★
                </span>
              ))}
            </div>

            <h3 className="mb-4 text-xl font-bold text-cyan-300">
              وش قال أبو عمار بعد ما شاف الشغل؟
            </h3>

            <blockquote className="text-lg leading-9 text-gray-100 sm:text-2xl sm:leading-10">
              &quot;والله يا جماعة الخير الشغل يبيض الوجه.. كنت شايل هم السطح
              وتسريب الموية بعد ما تشقق الرول القديم، لكن الشباب في أساس الأمن
              الخليجي شالوا القديم من جذوره، صنفروا وغسلوا السطح بذمة وضمير،
              وسكروا كل الشقوق بالجروت وعزلوه ثلاث وجوه أسمنتي مع الشاش والأكرلك
              الأبيض. ما قصروا صراحة، التزام بالوقت وأمانة في الشغل.. أنصح فيهم
              وبقوة!&quot;
            </blockquote>

            <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eab308] text-lg font-bold text-[#080d1a]">
                ع
              </div>
              <div>
                <p className="font-bold text-white">أبو عمار</p>
                <p className="text-sm text-gray-400">
                  عميل موثّق — خدمة عزل الأسطح
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Execution Steps (14 Steps) */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-14 text-center">
            <span className="text-sm font-semibold tracking-wider text-cyan-400">
              الدقة في كل تفصيلة
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              خطوات التنفيذ الـ <span className="text-[#eab308]">14</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-400">
              منهجية هندسية مدروسة نضمن فيها أعلى جودة والتصاق وحماية تدوم
              لسنوات طويلة.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {executionSteps.map((step) => (
              <div
                key={step.id}
                className="group relative rounded-2xl border border-cyan-500/20 bg-[#0f172a]/80 p-6 transition hover:border-[#eab308]/60 hover:bg-[#131d35]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-lg font-extrabold text-cyan-300 transition group-hover:bg-[#eab308] group-hover:text-[#080d1a]">
                    {step.id}
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-[#eab308]/70" />
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="relative overflow-hidden border-t border-yellow-500/20 bg-gradient-to-t from-[#060913] to-[#0d162c] py-20">
        <div className="container relative mx-auto max-w-4xl px-4 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500/15 text-[#eab308]">
            <Award className="h-8 w-8" />
          </div>

          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            لا تنتظر المطر يكشف عيوب سطحك!
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
            تواصل الآن مع فريق{" "}
            <span className="font-semibold text-[#eab308]">
              شركة أساس الأمن الخليجي
            </span>{" "}
            للفحص والمعاينة وتنفيذ العزل بأعلى الخامات بالسوق.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:0501206816"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#eab308] px-10 py-4 text-xl font-extrabold text-[#080d1a] shadow-lg shadow-yellow-500/25 transition hover:scale-105 hover:bg-yellow-400 sm:w-auto"
            >
              <Phone className="h-6 w-6" />
              <span dir="ltr">050 120 6816</span>
            </a>

            <a
              href="https://wa.me/966501206816"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-10 py-4 text-xl font-bold text-emerald-300 transition hover:bg-emerald-500/25 sm:w-auto"
            >
              <span>تواصل واتساب</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
