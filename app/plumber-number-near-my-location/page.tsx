"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  PhoneCall,
  MessageCircle,
  MapPin,
  Wrench,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  Droplets,
  AlertTriangle,
  SearchCheck,
  Layers,
  Cylinder,
  ArrowLeft,
} from "lucide-react";

const WHATSAPP_NUMBER = "966501206816";
const PHONE_NUMBER = "+966501206816";

const PLUMBER_SERVICES = [
  {
    title: "إصلاح الأعطال والتسربات الفورية",
    desc: "معالجة تسربات المياه، تغيير المحابس التالفة، وإصلاح الأعطال المفاجئة في الحمامات والمطابخ.",
    icon: Droplets,
  },
  {
    title: "تسليك المواسير وعلاج الانسداد",
    desc: "تنظيف وتسليك خطوط المياه والصرف ومعالجة ضعف الدفع وضغط المواسير بكفاءة.",
    icon: Wrench,
  },
  {
    title: "طوارئ السباكة والاستجابة السريعة",
    desc: "توجيه سريع لفني السباكة داخل الخرج في الحالات العاجلة مع إمكانية إرسال موقعك مباشرة.",
    icon: AlertTriangle,
  },
];

const LEAK_INSULATION_SERVICES = [
  {
    badge: "فحص بدون تكسير",
    title: "كشف تسربات المياه بالخرج",
    desc: "تحديد أماكن التسربات الخفية في الجدران والأرضيات وشبكات التغذية بدقة باستخدام أجهزة الكشف الحديثة قبل بدء أي إصلاح.",
    points: [
      "فحص ضغط الخطوط وتحديد نقطة التسرب بدقة",
      "الحد من ارتفاع فاتورة المياه وتلف الدهانات",
      "معالجة فورية بواسطة فنيي السباكة المختصين",
    ],
    whatsappText:
      "السلام عليكم، أحتاج خدمة كشف تسربات المياه في الخرج.",
    detailsUrl: "/services/water-leak-detection",
    icon: SearchCheck,
  },
  {
    badge: "حماية مائية وحرارية",
    title: "عزل الأسطح المائي والحراري",
    desc: "تنفيذ أنظمة عزل متكاملة لحماية الأسطح من تسرب مياه الأمطار والرطوبة وتخفيف تأثير حرارة الصيف العالية في الخرج.",
    points: [
      "عزل فوم ومائي معتمد يمنع الرشح والتشققات",
      "حماية الخرسانة والحديد من التآكل والرطوبة",
      "تقليل انتقال الحرارة داخل المبنى",
    ],
    whatsappText:
      "السلام عليكم، أستفسر عن خدمة عزل الأسطح في الخرج.",
    detailsUrl: "/services/roof-insulation",
    icon: Layers,
  },
  {
    badge: "نظافة وأمان الخزان",
    title: "عزل وتنظيف الخزانات الأرضية والعلوية",
    desc: "فحص وعزل الخزانات لمنع تسرب المياه للخارج أو اختلاط المياه الجوفية والأملاح بمياه الشرب، مع معالجة الشروخ والتعشيش.",
    points: [
      "عزل داخلي وخارجي آمن ومقاوم للرطوبة والأملاح",
      "معالجة فواصل التمدد والشروخ لمنع فقدان المياه",
      "اختبار الخزان بعد العزل لضمان إحكامه بالكامل",
    ],
    whatsappText:
      "السلام عليكم، أحتاج خدمة عزل وفحص الخزانات في الخرج.",
    detailsUrl: "/services/tank-cleaning",
    icon: Cylinder,
  },
];

const QUICK_NEIGHBORHOODS = [
  "حي السليمانية",
  "حي الخزامى",
  "حي المنتزه",
  "حي النهضة",
  "حي الفيصلية",
  "حي الريان",
];

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function PlumberNumberLandingPage() {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState("");
  const [problemType, setProblemType] = useState("إصلاح عطل أو تسرب فوري");
  const [locationCoords, setLocationCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");

  const handleDetectLocation = () => {
    setLocationError("");
    if (typeof window === "undefined" || !navigator.geolocation) {
      setLocationError(
        "المتصفح لا يدعم تحديد الموقع تلقائياً؛ يمكنك كتابة الحي."
      );
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocating(false);
      },
      () => {
        setLocationError(
          "لم يتم السماح بالوصول للموقع؛ يمكنك اختيار الحي أو كتابته يدوياً."
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const mapsLink = locationCoords
    ? `https://maps.google.com/?q=${locationCoords.lat},${locationCoords.lng}`
    : "";

  const whatsappMessage = `السلام عليكم، أحتاج رقم وخدمة سباك (${problemType})${
    selectedNeighborhood.trim() ? ` - الحي: ${selectedNeighborhood.trim()}` : ""
  }${mapsLink ? ` - موقعي الحالي: ${mapsLink}` : ""}`;

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#030b1c] text-white selection:bg-[#D4AF37] selection:text-[#030b1c]"
    >
      {/* 1. Hero - استهداف مباشر لـ "رقم سباك" و "سباك قريب من موقعي" */}
      <section className="relative overflow-hidden border-b border-[#00BFFF]/20 py-14 md:py-20">
        <div className="pointer-events-none absolute -top-24 right-1/2 h-72 w-72 translate-x-1/2 rounded-full bg-[#00BFFF]/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#081633] px-4 py-1.5 text-sm font-semibold text-[#D4AF37]">
              <MapPin className="h-4 w-4 text-[#00BFFF]" />
              <span>رقم سباك قريب من موقعك في الخرج — أساس الأمن الخليجي</span>
            </div>

            <h1 className="mb-5 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              <span className="text-[#00BFFF]">رقم سباك</span> قريب من موقعي في{" "}
              <span className="text-[#D4AF37]">الخرج</span> للتدخل الفوري
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              تبحث عن رقم سباك قريب منك في الخرج لحل تسرب مياه، انسداد مواسير،
              أو عطل سباكة مفاجئ؟ تواصل مباشرة عبر الهاتف أو واتساب وحدد موقعك
              ليصلك الفني بأسرع وقت.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-4 text-base font-extrabold text-[#030b1c] shadow-[0_6px_24px_rgba(212,175,55,0.35)] transition hover:scale-[1.02] hover:bg-[#e5c158] sm:w-auto"
              >
                <PhoneCall className="h-5 w-5" />
                <span>اتصل بالسباك الآن: {PHONE_NUMBER}</span>
              </a>

              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#00BFFF]/50 bg-[#081633] px-7 py-4 text-base font-bold text-white transition hover:border-[#00BFFF] hover:bg-[#0d224d] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 text-[#00BFFF]" />
                <span>تواصل واتساب مع السباك</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 text-sm text-slate-200 sm:grid-cols-3">
              <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07142e]/80 px-4 py-3">
                <Clock className="h-4 w-4 text-[#D4AF37]" />
                <span>استجابة سريعة داخل الخرج</span>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07142e]/80 px-4 py-3">
                <Navigation className="h-4 w-4 text-[#00BFFF]" />
                <span>إمكانية مشاركة موقعك بضغطة</span>
              </div>
              <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07142e]/80 px-4 py-3">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                <span>فحص ومعالجة واضحة</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. سكشن تحديد الموقع الأقرب + طلب السباك */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#0a1d42] to-[#061126] p-6 sm:p-10 shadow-2xl">
            <div className="mb-6 text-center">
              <h2 className="mb-2 text-2xl font-extrabold text-white md:text-3xl">
                اطلب <span className="text-[#00BFFF]">سباكاً قريباً</span> من
                موقعك في الخرج
              </h2>
              <p className="text-sm text-slate-300 md:text-base">
                اختر حيك أو حدد موقعك الجغرافي ليتم إرسال طلبك مع الموقع
                مباشرة إلى واتساب.
              </p>
            </div>

            {/* أزرار أحياء سريعة */}
            <div className="mb-5">
              <p className="mb-2 text-xs font-bold text-[#D4AF37]">
                أحياء سريعة في الخرج:
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_NEIGHBORHOODS.map((district) => {
                  const active = selectedNeighborhood === district;
                  return (
                    <button
                      key={district}
                      type="button"
                      onClick={() => setSelectedNeighborhood(district)}
                      className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                        active
                          ? "border-[#D4AF37] bg-[#D4AF37] text-[#030b1c]"
                          : "border-[#00BFFF]/30 bg-[#030b1c] text-slate-200 hover:border-[#00BFFF]"
                      }`}
                    >
                      {district}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#D4AF37]">
                  الحي أو الشارع القريب منك
                </label>
                <input
                  type="text"
                  value={selectedNeighborhood}
                  onChange={(e) => setSelectedNeighborhood(e.target.value)}
                  placeholder="اكتب الحي أو الشارع في الخرج..."
                  className="w-full rounded-xl border border-[#00BFFF]/30 bg-[#030b1c] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#D4AF37]">
                  نوع الخدمة المطلوبة
                </label>
                <select
                  value={problemType}
                  onChange={(e) => setProblemType(e.target.value)}
                  className="w-full rounded-xl border border-[#00BFFF]/30 bg-[#030b1c] px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                >
                  <option value="إصلاح عطل أو تسرب فوري">
                    إصلاح عطل أو تسرب فوري
                  </option>
                  <option value="تسليك مواسير أو معالجة انسداد">
                    تسليك مواسير أو معالجة انسداد
                  </option>
                  <option value="كشف تسربات المياه">كشف تسربات المياه</option>
                  <option value="عزل أسطح أو عزل خزانات">
                    عزل أسطح أو عزل خزانات
                  </option>
                  <option value="ضعف دفع المياه أو فحص الخزان">
                    ضعف دفع المياه أو فحص الخزان
                  </option>
                </select>
              </div>
            </div>

            {/* زر تحديد الموقع الجغرافي */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#030b1c]/80 p-4">
              <div className="text-xs leading-relaxed text-slate-300">
                {locationCoords ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    تم تحديد موقعك وسيتم إرفاق رابط الخريطة في رسالة واتساب.
                  </span>
                ) : (
                  <span>
                    تريد إرسال موقعك الدقيق على الخريطة للسباك؟ اضغط تحديد
                    موقعي.
                  </span>
                )}
                {locationError && (
                  <p className="mt-1 text-amber-400">{locationError}</p>
                )}
              </div>

              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={locating}
                className="inline-flex items-center gap-2 rounded-xl border border-[#00BFFF]/50 bg-[#081633] px-4 py-2.5 text-xs font-bold text-[#00BFFF] transition hover:bg-[#0d224d] disabled:opacity-60"
              >
                <Navigation className="h-4 w-4" />
                <span>
                  {locating ? "جاري تحديد الموقع..." : "تحديد موقعي الآن"}
                </span>
              </button>
            </div>

            {/* أزرار الإرسال والاتصال */}
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-3.5 text-sm font-extrabold text-[#030b1c] shadow-[0_6px_20px_rgba(212,175,55,0.35)] transition hover:bg-[#e5c158] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                <span>إرسال الطلب والموقع عبر واتساب</span>
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#00BFFF]/50 bg-[#081633] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#0d224d] sm:w-auto"
              >
                <PhoneCall className="h-4 w-4 text-[#00BFFF]" />
                <span>اتصال مباشر: {PHONE_NUMBER}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. خدمات السباكة التي يغطيها الرقم */}
      <section className="border-t border-[#00BFFF]/15 bg-[#061126] py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-2xl font-extrabold md:text-4xl">
              متى تحتاج <span className="text-[#00BFFF]">رقم سباك</span> في
              الخرج؟
            </h2>
            <p className="mx-auto max-w-2xl text-slate-300">
              تغطية عملية لأبرز أعطال السباكة والمواسير لضمان معالجة سريعة
              ومستقرة.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PLUMBER_SERVICES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#00BFFF]/25 bg-[#081633] p-6"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. سكشن كشف التسريب وعزل الأسطح والخزانات */}
      <section className="border-t border-[#00BFFF]/15 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#081633] px-4 py-1 text-xs font-bold text-[#D4AF37]">
              <ShieldCheck className="h-4 w-4 text-[#00BFFF]" />
              <span>حلول وقائية وعلاجية متكاملة في الخرج</span>
            </div>
            <h2 className="mb-3 text-2xl font-extrabold md:text-4xl">
              خدمات <span className="text-[#00BFFF]">كشف التسريب</span>{" "}
              و<span className="text-[#D4AF37]">عزل الأسطح والخزانات</span>
            </h2>
            <p className="mx-auto max-w-2xl text-slate-300">
              لا تقتصر خدماتنا على إصلاح أعطال السباكة الظاهرة؛ نوفر فحص
              التسربات الخفية وعزل الأسطح والخزانات لحماية المبنى من الرطوبة
              وتسرب المياه.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {LEAK_INSULATION_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-[#00BFFF]/25 bg-[#07142e] p-6 transition hover:border-[#D4AF37]"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="rounded-full bg-[#00BFFF]/15 px-3 py-1 text-xs font-bold text-[#00BFFF]">
                        {service.badge}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-white">
                      {service.title}
                    </h3>

                    <p className="mb-4 text-sm leading-relaxed text-slate-300">
                      {service.desc}
                    </p>

                    <ul className="space-y-2 text-xs text-slate-200">
                      {service.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                    <a
                      href={buildWhatsAppUrl(service.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-3 text-sm font-extrabold text-[#030b1c] transition hover:bg-[#e5c158]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>اطلب الخدمة عبر واتساب</span>
                    </a>

                    <Link
                      href={service.detailsUrl}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#00BFFF]/30 bg-[#081633] px-4 py-2.5 text-xs font-bold text-[#00BFFF] transition hover:border-[#00BFFF]"
                    >
                      <span>تفاصيل الخدمة</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}