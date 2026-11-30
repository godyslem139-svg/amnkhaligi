"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  PhoneCall,
  MessageCircle,
  Droplets,
  Wrench,
  Gauge,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Star,
  MapPin,
  ArrowLeft,
  Flame,
  Cpu,
  Truck,
} from "lucide-react";

const WHATSAPP_NUMBER = "966501206816";
const PHONE_NUMBER = "+966501206816";

type RequestType =
  | "tank-weak"
  | "pipe-clog"
  | "feed-weak"
  | "emergency-tanker";

interface IssueItem {
  id: Exclude<RequestType, "emergency-tanker">;
  badge: string;
  title: string;
  symptoms: string;
  causes: string;
  solution: string;
  ctaLabel: string;
}

const ISSUES: IssueItem[] = [
  {
    id: "tank-weak",
    badge: "مشكلة شائعة في الخرج",
    title: "ضعف مواسير مياه الخزان وضعف الدفع",
    symptoms:
      "المياه تنزل ضعيفة من الأدوار العلوية أو تتقطع عند فتح أكثر من حنفية.",
    causes:
      "تكلس وترسبات داخل مواسير الخزان، أو انسداد جزئي في محبس الخروج، أو هواء محبوس في الخطوط.",
    solution:
      "فحص خطوط الخزان وضخ وتنظيف المواسير ومعالجة نقاط الضعف لضمان تدفق منتظم.",
    ctaLabel: "اطلب فحص مواسير الخزان",
  },
  {
    id: "pipe-clog",
    badge: "تدخل سريع",
    title: "انسداد مواسير المياه والصرف",
    symptoms:
      "بطء تصريف المياه، ارتجاع الروائح، أو توقف تدفق المياه في بعض الخطوط.",
    causes:
      "تراكم الرواسب والدهون والأملاح أو انحناءات ومواسير قديمة متهالكة.",
    solution:
      "تسليك ومعالجة الانسداد بأدوات متخصصة بدون تكسير عشوائي مع اختبار سريان المياه.",
    ctaLabel: "اطلب علاج الانسداد الآن",
  },
  {
    id: "feed-weak",
    badge: "فحص دقيق",
    title: "ضعف مياه مواسير شبكة التغذية",
    symptoms:
      "انخفاض ملحوظ في ضغط المياه الواصلة للمبنى أو ارتفاع غير مبرر في الفاتورة.",
    causes:
      "تسرب خفي في خط التغذية، أو تضيق المواسير بفعل الترسبات، أو خلل في المحابس الرئيسية.",
    solution:
      "كشف التسربات وفحص ضغط شبكة التغذية وتحديد العطل بدقة قبل بدء أي إصلاح.",
    ctaLabel: "اطلب فحص شبكة التغذية",
  },
];

const SALINITY_HEAT_IMPACTS = [
  {
    title: "ترسب الأملاح وتضيق المواسير",
    desc: "المياه ذات الملوحة العالية تترك بمرور الوقت قشوراً وترسبات ملحية داخل جدران المواسير، مما يضيّق مجرى المياه ويُضعف الدفع تدريجياً.",
  },
  {
    title: "تأثير حرارة الجو العالية في الخرج",
    desc: "ارتفاع درجات الحرارة يزيد التمدد الحراري للمواسير والوصلات ويضاعف إجهاد الشبكة، ما يرفع احتمالية حدوث ضعف في الضغوط أو تسربات خفية.",
  },
  {
    title: "تسارع الانسدادات وضعف التغذية",
    desc: "اجتماع الأملاح والحرارة يسرّع من تراكم الرواسب والمواد العالقة داخل الخزانات والخطوط، فتظهر مشاكل ضعف الخزان أو انسداد المواسير بشكل متكرر.",
  },
];

const TECH_METHODS = [
  {
    title: "أجهزة كشف وفحص متقدمة",
    desc: "نعتمد على أجهزة فحص وتشخيص حديثة لتحديد نقاط الضعف والانسداد والتسرب بدقة دون عشوائية أو تكسير غير مبرر.",
  },
  {
    title: "المعالجة والاختبار بالنيتروجين",
    desc: "نستخدم تقنيات الفحص والمعالجة بضغط النيتروجين المنضبط لاختبار الخطوط ومساعدة معالجة الانسدادات والتأكد من سلامة الضغط وتحمل الشبكة.",
  },
  {
    title: "تحديث مستمر للمعدات",
    desc: "نحرص على تحديث معداتنا وأدوات العمل باستمرار لمواكبة أعطال الشبكات والمواسير وتقديم نتيجة أسرع وأكثر اعتمادية.",
  },
];

const PROJECTS = [
  {
    title: "معالجة ضعف دفع مياه الخزان وتنظيف الخطوط",
    location: "الخرج — حي السليمانية",
    category: "مواسير الخزان",
    result: "عودة قوة التدفق في كامل الأدوار خلال نفس اليوم",
    img: "/معالجة ضعف دفع مياه الخزان وتنظيف الخطوط.jpg",
  },
  {
    title: "علاج انسداد مواسير حاد واختبار السريان",
    location: "الخرج — حي الخزامى",
    category: "علاج الانسداد",
    result: "فتح المسار بالكامل وإزالة الترسبات دون تكسير الواجهة",
    img: "/علاج انسداد مواسير حاد واختبار السريان.jpeg",
  },
  {
    title: "فحص شبكة التغذية وكشف تسرب خط رئيسي",
    location: "الخرج — حي المنتزه",
    category: "شبكة التغذية",
    result: "تحديد نقطة الضعف بدقة واستقرار ضغط المياه والفاتورة",
    img: "/فحص شبكة التغذية وكشف تسرب خط رئيسي (1).jpg",
  },
];

const TESTIMONIALS = [
  {
    name: "أبو خالد العتيبي",
    district: "الخرج",
    service: "ضعف دفع مواسير الخزان",
    rating: 5,
    comment:
      "كان عندنا ضعف شديد في موية الخزان بالدور الثاني، جو وفحصوا الخطوط وحددوا المشكلة بسرعة ورجع الدفع ممتاز.",
  },
  {
    name: "سلطان الدوسري",
    district: "الخرج",
    service: "علاج انسداد المواسير",
    rating: 5,
    comment:
      "تعامل راقٍ وسرعة وصول داخل الخرج، عالجوا انسداد المواسير بدون فوضى وتأكدوا إن التصريف شغال تمام.",
  },
  {
    name: "فهد السبيعي",
    district: "الخرج",
    service: "ضعف شبكة التغذية وكشف التسربات",
    rating: 5,
    comment:
      "أفادوني في فحص خط التغذية ومعرفة سبب ضعف المياه بدقة وبسعر واضح جداً مقارنة بغيرهم.",
  },
];

const REQUEST_LABELS: Record<RequestType, string> = {
  "tank-weak": "ضعف مواسير مياه الخزان",
  "pipe-clog": "انسداد المواسير",
  "feed-weak": "ضعف مياه شبكة التغذية",
  "emergency-tanker": "طلب وايت طوارئ في الخرج",
};

function buildWhatsAppUrl(customMessage: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage)}`;
}

export default function WaterPipesLandingPage() {
  const [selectedRequest, setSelectedRequest] =
    useState<RequestType>("tank-weak");
  const [neighborhood, setNeighborhood] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const quickWhatsAppMessage = `السلام عليكم، أحتاج خدمة في الخرج بخصوص: ${REQUEST_LABELS[selectedRequest]}${
    neighborhood.trim() ? ` (الحي: ${neighborhood.trim()})` : ""
  }${customerPhone.trim() ? ` - رقم التواصل: ${customerPhone.trim()}` : ""}`;

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#030b1c] text-white selection:bg-[#D4AF37] selection:text-[#030b1c]"
    >
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[#00BFFF]/20 py-14 md:py-20">
        <div className="pointer-events-none absolute -top-24 right-1/2 h-72 w-72 translate-x-1/2 rounded-full bg-[#00BFFF]/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#081633] px-4 py-1.5 text-sm font-semibold text-[#D4AF37]">
              <MapPin className="h-4 w-4 text-[#00BFFF]" />
              <span>خدمات فورية في الخرج — أساس الأمن الخليجي</span>
            </div>

            <h1 className="mb-5 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              حل{" "}
              <span className="text-[#00BFFF]">ضعف مواسير مياه الخزان</span>{" "}
              وعلاج <span className="text-[#D4AF37]">انسداد المواسير</span>{" "}
              وضعف شبكة التغذية في الخرج
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              لو تعاني من ضعف دفع الماء من الخزان، أو انسداد مواسير المياه
              والصرف، أو ضعف ضغط مواسير شبكة التغذية داخل الخرج، نوفر لك فحصاً
              دقيقاً ومعالجة عملية تحل المشكلة من جذورها.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={buildWhatsAppUrl(
                  "السلام عليكم، أريد طلب فحص ومعالجة لمشكلة في المواسير أو الخزان في الخرج."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-4 text-base font-extrabold text-[#030b1c] shadow-[0_6px_24px_rgba(212,175,55,0.35)] transition hover:scale-[1.02] hover:bg-[#e5c158] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                <span>احجز فحصك عبر واتساب الآن</span>
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#00BFFF]/50 bg-[#081633] px-7 py-4 text-base font-bold text-white transition hover:border-[#00BFFF] hover:bg-[#0d224d] sm:w-auto"
              >
                <PhoneCall className="h-5 w-5 text-[#00BFFF]" />
                <span>اتصال مباشر: {PHONE_NUMBER}</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 text-sm text-slate-200 sm:grid-cols-3">
              <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07142e]/80 px-4 py-3">
                <Clock className="h-4 w-4 text-[#D4AF37]" />
                <span>استجابة سريعة داخل الخرج</span>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07142e]/80 px-4 py-3">
                <Gauge className="h-4 w-4 text-[#00BFFF]" />
                <span>تشخيص دقيق لضعف الضغط والانسداد</span>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07142e]/80 px-4 py-3">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                <span>تنفيذ منظم وجودة مضمونة</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. سكشن تشخيص المشاكل الثلاث */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-2xl font-extrabold md:text-4xl">
              حدد المشكلة التي تواجهك في{" "}
              <span className="text-[#00BFFF]">الخرج</span>
            </h2>
            <p className="mx-auto max-w-2xl text-slate-300">
              كل عرض له سبب مختلف؛ اختيار المشكلة يوضح لك أبرز الأسباب والحل
              المناسب ويربط طلبك مباشرة بالفريق المختص.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ISSUES.map((issue, idx) => {
              const isSelected = selectedRequest === issue.id;
              const IconComponent =
                idx === 0 ? Droplets : idx === 1 ? Wrench : Gauge;

              return (
                <div
                  key={issue.id}
                  onClick={() => setSelectedRequest(issue.id)}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                    isSelected
                      ? "border-[#D4AF37] bg-[#0a1d42] shadow-[0_0_30px_rgba(212,175,55,0.18)]"
                      : "border-[#00BFFF]/25 bg-[#07142e] hover:border-[#00BFFF]/60"
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="rounded-full bg-[#00BFFF]/15 px-3 py-1 text-xs font-bold text-[#00BFFF]">
                        {issue.badge}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                        <IconComponent className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-white">
                      {issue.title}
                    </h3>

                    <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                      <p>
                        <strong className="text-[#D4AF37]">الأعراض: </strong>
                        {issue.symptoms}
                      </p>
                      <p>
                        <strong className="text-[#00BFFF]">
                          الأسباب المحتملة:{" "}
                        </strong>
                        {issue.causes}
                      </p>
                      <p>
                        <strong className="text-white">المعالجة: </strong>
                        {issue.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <a
                      href={buildWhatsAppUrl(
                        `السلام عليكم، أستفسر عن خدمة (${issue.title}) في الخرج.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-3 text-sm font-extrabold text-[#030b1c] transition hover:bg-[#e5c158]"
                    >
                      <span>{issue.ctaLabel}</span>
                      <ArrowLeft className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. تأثير المياه المالحة وحرارة الجو في الخرج */}
      <section className="border-y border-[#00BFFF]/15 bg-[#061126] py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00BFFF]/30 bg-[#081633] px-4 py-1 text-xs font-bold text-[#00BFFF]">
              <Flame className="h-4 w-4 text-[#D4AF37]" />
              <span>لماذا تتكرر المشكلة في الخرج؟</span>
            </div>
            <h2 className="mb-3 text-2xl font-extrabold md:text-4xl">
              تأثير <span className="text-[#00BFFF]">المياه المالحة</span>{" "}
              و<span className="text-[#D4AF37]">حرارة الجو</span> على المواسير
            </h2>
            <p className="mx-auto max-w-2xl text-slate-300">
              ملوحة المياه مع حرارة الجو العالية تسبب ترسبات وتكلسات داخل
              الخطوط وتؤثر على كفاءة الضخ، مما يجعل الفحص والمعالجة الدورية
              ضرورة لحماية الشبكة.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SALINITY_HEAT_IMPACTS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#00BFFF]/25 bg-[#081633] p-6"
              >
                <h3 className="mb-3 text-lg font-bold text-[#D4AF37]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. المعالجة بالأجهزة الحديثة والنيتروجين وتحديث المعدات */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#081633] px-4 py-1 text-xs font-bold text-[#D4AF37]">
              <Cpu className="h-4 w-4 text-[#00BFFF]" />
              <span>منهجية العمل والتجهيزات</span>
            </div>
            <h2 className="mb-3 text-2xl font-extrabold md:text-4xl">
              كيف نعالج المشكلة{" "}
              <span className="text-[#00BFFF]">بالأجهزة والنيتروجين</span>{" "}
              و<span className="text-[#D4AF37]">تحديث المعدات</span>؟
            </h2>
            <p className="mx-auto max-w-2xl text-slate-300">
              نجمع بين الفحص بالأجهزة المتخصصة والضغط بالنيتروجين وتحديث
              المعدات للوصول إلى تشخيص دقيق ومعالجة فعالة تحافظ على سلامة
              المواسير.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TECH_METHODS.map((method, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#07142e] p-6 transition hover:border-[#00BFFF]/50"
              >
                <h3 className="mb-3 text-lg font-bold text-white">
                  {method.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {method.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. نماذج من مشاريعنا وأعمالنا في الخرج */}
      <section className="border-y border-[#00BFFF]/15 bg-[#061126] py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-2xl font-extrabold md:text-4xl">
              نماذج من <span className="text-[#D4AF37]">مشاريعنا</span> في الخرج
            </h2>
            <p className="mx-auto max-w-2xl text-slate-300">
              أمثلة عملية لحالات ضعف ضغط المياه، مشاكل الخزانات، وعلاج انسداد
              المواسير التي تم التعامل معها.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {PROJECTS.map((project, index) => (
              <article
                key={index}
                className="group overflow-hidden rounded-2xl border border-[#00BFFF]/25 bg-[#081633] transition hover:border-[#D4AF37]"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={project.img}
                    alt={`${project.title} - ${project.location}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute top-3 right-3 rounded-lg bg-[#030b1c]/90 px-3 py-1 text-xs font-bold text-[#D4AF37]">
                    {project.category}
                  </span>
                </div>

                <div className="p-5">
                  <p className="mb-1 text-xs font-semibold text-[#00BFFF]">
                    {project.location}
                  </p>
                  <h3 className="mb-3 text-lg font-bold text-white">
                    {project.title}
                  </h3>
                  <div className="flex items-start gap-2 rounded-xl bg-[#030b1c]/70 p-3 text-xs leading-relaxed text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>
                      <strong>النتيجة:</strong> {project.result}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. آراء العملاء في الخرج */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-2xl font-extrabold md:text-4xl">
              آراء <span className="text-[#00BFFF]">عملائنا</span> في الخرج
            </h2>
            <p className="mx-auto max-w-2xl text-slate-300">
              ثقة العملاء تُبنى على وضوح التشخيص وسرعة الإنجاز واستقرار النتيجة.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#07142e] p-6"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#D4AF37]">
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#00BFFF]">{item.service}</span>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-slate-200">
                    “{item.comment}”
                  </p>
                </div>

                <div className="border-t border-white/10 pt-3 text-sm">
                  <p className="font-bold text-white">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.district}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. فقرة/كارت مختصر لخدمة وايت الطوارئ في الخرج */}
      <section className="pb-10">
        <div className="container mx-auto px-4">
          <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-5 rounded-2xl border border-[#00BFFF]/30 bg-[#07142e] p-6 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#00BFFF]">
                <Truck className="h-4 w-4 text-[#D4AF37]" />
                <span>وايت طوارئ في الخرج</span>
              </div>
              <h3 className="text-lg font-extrabold text-white">
                تحتاج وايت طوارئ أو تدخل عاجل داخل الخرج؟
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300">
                نوفر سرعة استجابة وتوجيه مباشر لحالات الطوارئ والانقطاع في
                الخرج؛ تواصل معنا عبر واتساب أو الهاتف لتحديد الموقع والوصول
                الأسرع.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto">
              <a
                href={buildWhatsAppUrl(
                  "السلام عليكم، أحتاج طلب وايت طوارئ في الخرج."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00BFFF] px-5 py-2.5 text-sm font-extrabold text-[#030b1c] transition hover:bg-[#38cbff]"
              >
                <Truck className="h-4 w-4" />
                <span>طلب وايت طوارئ</span>
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 px-5 py-2.5 text-sm font-bold text-[#D4AF37] transition hover:bg-[#0d224d]"
              >
                <PhoneCall className="h-4 w-4" />
                <span>اتصال سريع</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. سكشن تحويل نهائي واحد (Final Conversion Box) */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#0a1d42] to-[#061126] p-6 sm:p-10 shadow-2xl">
            <div className="mb-6 text-center">
              <h2 className="mb-2 text-2xl font-extrabold text-white md:text-3xl">
                اطلب فحص ومعالجة المشكلة في الخرج الآن
              </h2>
              <p className="text-sm text-slate-300 md:text-base">
                اختر نوع المشكلة أو طلب الوايت وأدخل الحي أو رقمك ليتم تجهيز
                طلبك وإرساله مباشرة عبر واتساب في ثوانٍ.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#D4AF37]">
                  نوع الخدمة / المشكلة
                </label>
                <select
                  value={selectedRequest}
                  onChange={(e) =>
                    setSelectedRequest(e.target.value as RequestType)
                  }
                  className="w-full rounded-xl border border-[#00BFFF]/30 bg-[#030b1c] px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                >
                  <option value="tank-weak">ضعف مواسير مياه الخزان</option>
                  <option value="pipe-clog">انسداد المواسير</option>
                  <option value="feed-weak">ضعف مياه شبكة التغذية</option>
                  <option value="emergency-tanker">وايت طوارئ في الخرج</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#D4AF37]">
                  الحي في الخرج (اختياري)
                </label>
                <input
                  type="text"
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="مثال: السليمانية، الخزامى..."
                  className="w-full rounded-xl border border-[#00BFFF]/30 bg-[#030b1c] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#D4AF37]">
                  رقم الجوال للتواصل (اختياري)
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="05xxxxxxxx"
                  className="w-full rounded-xl border border-[#00BFFF]/30 bg-[#030b1c] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(quickWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-3.5 text-sm font-extrabold text-[#030b1c] shadow-[0_6px_20px_rgba(212,175,55,0.35)] transition hover:bg-[#e5c158] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                <span>إرسال الطلب عبر واتساب</span>
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#00BFFF]/50 bg-[#081633] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#0d224d] sm:w-auto"
              >
                <PhoneCall className="h-4 w-4 text-[#00BFFF]" />
                <span>اتصل الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}