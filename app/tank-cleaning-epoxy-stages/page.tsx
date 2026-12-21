import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "مراحل تنظيف وعزل الخزانات بالإيبوكسي بالخرج | أساس الأمن الخليجي",
  description:
    "تعرف على 10 مراحل لتنظيف وعزل الخزانات بالإيبوكسي بالخرج مع فيديو Epoxy.mp4 ورأي عميل وتقرير موثق. احجز فحصك الآن عبر واتساب مع أساس الأمن الخليجي.",
  alternates: {
    canonical: "https://www.amnkhaligi.com/tank-cleaning-epoxy-stages",
  },
};

const STAGES = [
  {
    step: "01",
    title: "المرحلة الأولى",
    desc: "سحب المياه الموجودة داخل الخزان وتجهيزه لعملية التنظيف والعزل.",
  },
  {
    step: "02",
    title: "المرحلة الثانية",
    desc: "إزالة الأتربة والرواسب والشوائب.",
  },
  {
    step: "03",
    title: "المرحلة الثالثة",
    desc: "إزالة الأجزاء التالفة وتجهيز الخزان.",
  },
  {
    step: "04",
    title: "المرحلة الرابعة",
    desc: "تنظيف الجدران وإزالة الشوائب.",
  },
  {
    step: "05",
    title: "المرحلة الخامسة",
    desc: "ترميم الزوايا وسد الفتحات بالأسمنت.",
  },
  {
    step: "06",
    title: "المرحلة السادسة",
    desc: "إزالة الأجزاء التالفة من الأرضية.",
  },
  {
    step: "07",
    title: "المرحلة السابعة",
    desc: "توزيع مادة المعالجة على أرضية الخزان.",
  },
  {
    step: "08",
    title: "المرحلة الثامنة",
    desc: "تطبيق طبقة البرايمر التأسيسية.",
  },
  {
    step: "09",
    title: "المرحلة التاسعة",
    desc: "تطبيق عزل الإيبوكسي لحماية الخزان.",
  },
  {
    step: "10",
    title: "المرحلة العاشرة",
    desc: "استكمال دهان الإيبوكسي حول فتحة الخزان لضمان تغطية كاملة.",
  },
];

const WHATSAPP_URL =
  "https://wa.me/966501206816?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%B4%D8%A7%D9%87%D8%AF%D8%AA%20%D9%85%D8%B1%D8%A7%D8%AD%D9%84%20%D8%AA%D9%86%D8%B8%D9%8A%D9%81%20%D9%88%D8%B9%D8%B2%D9%84%20%D8%A7%D9%84%D8%AE%D8%B2%D8%A7%D9%86%20%D8%A8%D8%A7%D9%84%D8%A5%D9%8A%D8%A8%D9%88%D9%83%D8%B3%D9%8A%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AE%D8%B1%D8%AC%20%D9%88%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%AD%D8%AC%D8%B2%20%D8%A7%D9%84%D8%AE%D8%AF%D9%85%D8%A9";

export default function TankCleaningEpoxyStagesPage() {
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "مراحل تنظيف وعزل الخزانات بالإيبوكسي في الخرج",
    description:
      "توثيق عملي لخطوات تنظيف الخزان ومعالجته وعزله بالإيبوكسي في الخرج من سحب المياه حتى التغطية النهائية حول فتحة الخزان.",
    thumbnailUrl: ["https://www.amnkhaligi.com/epoxy-thumb.webp"],
    uploadDate: "2026-12-21T00:00:00+03:00",
    contentUrl: "https://www.amnkhaligi.com/Epoxy.mp4",
    embedUrl: "https://www.amnkhaligi.com/tank-cleaning-epoxy-stages",
    publisher: {
      "@type": "Organization",
      name: "أساس الأمن الخليجي",
      logo: {
        "@type": "ImageObject",
        url: "https://www.amnkhaligi.com/logo.png",
      },
    },
  };
  return (
    <main dir="rtl" className="min-h-screen bg-[#040d1a] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />
      {/* Hero + CTA */}
      <section className="border-b border-[#D4AF37]/25 bg-gradient-to-b from-[#07152b] to-[#040d1a] py-16 px-4">
        <div className="mx-auto max-w-6xl space-y-6">
          <span className="inline-block rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-4 py-1 text-sm font-bold text-[#D4AF37]">
            دراسة حالة واقعية • الخرج
          </span>

          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            أبو فهد كلمنا وخزانه مليان رواسب وتشققات: كيف عزلناه بالإيبوكسي في
            10 خطوات؟
          </h1>

          <p className="max-w-3xl text-base leading-8 text-gray-300">
            تواصل معنا أبو فهد في الخرج بعد ما لاحظ تغيّر لون المياه وظهور روائح
            وتقشّر في الجدران الداخلية للخزان، وكان متخوف من تكرار التنظيف
            التقليدي بلا نتيجة. استلمنا الموقع، سحبنا المياه، عالجنا العيوب،
            ونفّذنا عزل إيبوكسي متكامل حتى تغطية فتحة الخزان بالكامل.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#040d1a] transition hover:opacity-90"
            >
              اطلب معاينة خزانك عبر واتساب
            </a>
            <a
              href="tel:+966501206816"
              className="rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#D4AF37]"
            >
              اتصال مباشر: ‎+966 50 120 6816
            </a>
          </div>
        </div>
      </section>

      {/* 10 Stages */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                المراحل العشر لتنظيف وعزل الخزان
              </h2>
              <p className="mt-2 text-sm text-gray-300">
                كل مرحلة تُنفّذ بترتيب هندسي لضمان التصاق العزل وسلامة المياه.
              </p>
            </div>
            <Link
              href="/services/tank-cleaning"
              className="text-sm font-semibold text-[#FACC15] hover:underline"
            >
              العودة إلى صفحة خدمة تنظيف الخزانات ←
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {STAGES.map((stage) => (
              <article
                key={stage.step}
                className="flex items-start gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#07152b]/90 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-sm font-extrabold text-[#FACC15]">
                  {stage.step}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#FACC15]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-sm leading-7 text-gray-200">
                    {stage.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Video Section: Epoxy.mp4 */}
      <section className="border-y border-[#D4AF37]/25 bg-[#07152b] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="space-y-2 text-center">
            <span className="inline-block rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3.5 py-1 text-xs font-bold text-[#FACC15]">
              توثيق مرئي • Epoxy.mp4
            </span>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              شاهد تنفيذ عزل الإيبوكسي داخل الخزان
            </h2>
          </div>

          <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl border-2 border-[#D4AF37]/70 bg-[#061124] shadow-2xl">
            <video
              controls
              preload="metadata"
              playsInline
              poster="/epoxy-thumb.webp"
              className="aspect-[9/16] max-h-[78vh] w-full bg-[#040d1a] object-contain"
            >
              <source src="/Epoxy.mp4" type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو.
            </video>
          </div>
        </div>
      </section>

      {/* Saudi Customer Review (Al-Kharj) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#D4AF37]/35 bg-[#07152b]/95 p-7 sm:p-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#FACC15]">
              ★★★★★ رأي عميل موثّق • الخرج
            </span>
            <span className="text-xs text-gray-400">
              خدمة تنظيف وعزل إيبوكسي
            </span>
          </div>
          <blockquote className="text-base leading-8 text-gray-100 sm:text-lg">
            “بيض الله وجيههم، الشغل تم عندي في الخرج على أصوله. سحبوا الموية
            ونظفوا الخزان من الرواسب، وبعدها رمموا الزوايا وضبطوا طبقة الإيبوكسي
            حتى حول الفتحة. شغل نظيف ومرتب ويستاهل.”
          </blockquote>
          <p className="mt-4 text-sm font-bold text-[#FACC15]">
            — أبو فهد العتيبي، حي النزهة – الخرج
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#D4AF37]/25 bg-gradient-to-r from-[#07152b] via-[#0c2242] to-[#07152b] py-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">
              تحتاج تنظيف وعزل خزانك بالإيبوكسي في الخرج؟
            </h2>
            <p className="mt-1 text-sm text-gray-300">
              تواصل معنا مباشرة لتحديد موعد المعاينة وإرسال عرض السعر.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#040d1a] transition hover:opacity-95"
            >
              اطلب الخدمة عبر واتساب الآن
            </a>
            <Link
              href="/water-leak-detection-case-study"
              className="rounded-xl border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-[#D4AF37]"
            >
              دراسة حالة كشف التسربات
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
