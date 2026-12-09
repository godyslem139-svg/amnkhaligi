"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Services() {
  const servicesList = [
    {
      title: "كشف تسربات المياه",
      img: "/water leak detection.webp",
      url: "/services/water-leak-detection",
    },
    {
      title: "ترميم وبناء",
      img: "/restoration construction.webp",
      url: "/services/restoration-and-construction",
    },
    {
      title: "تسليك مجاري",
      img: "/drain cleaning.webp",
      url: "/services/sewage-clearing",
    },
    {
      title: "عزل أسطح",
      img: "/roof waterproofing.webp",
      url: "/services/roof-insulation",
    },
    {
      title: "رش مبيدات",
      img: "/pesticide spraying.webp",
      url: "/services/pest-control",
    },
    {
      title: "غسيل مكيفات",
      img: "/air conditioner cleaning.webp",
      url: "/services/ac-washing",
    },
    {
      title: "غسيل خزانات",
      img: "/water tank cleaning.webp",
      url: "/services/tank-cleaning",
    },
  ];

  const renderCard = (
    service: (typeof servicesList)[number],
    key: string,
    isDuplicate: boolean
  ) => {
    const TitleTag = isDuplicate ? "span" : "h3";

    return (
      <div
        key={key}
        aria-hidden={isDuplicate || undefined}
        className="relative block w-[280px] md:w-[350px] h-[400px] md:h-[500px] rounded-2xl overflow-hidden group border border-[#00BFFF]/30 hover:border-[#D4AF37] transition-all duration-500 shadow-lg flex-shrink-0"
      >
        <Link
          href={service.url}
          tabIndex={isDuplicate ? -1 : undefined}
          aria-label={`صفحة خدمة ${service.title}`}
          className="absolute inset-0 z-10"
        >
          <Image
            src={service.img}
            alt={`${service.title} في الخرج - أساس الأمن الخليجي`}
            title={service.title}
            fill
            className="object-cover transform group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 768px) 280px, 350px"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#030b1c] via-[#030b1c]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
        </Link>

        <div className="relative z-20 h-full p-6 flex flex-col justify-end gap-4 pointer-events-none">
          <Link
            href={service.url}
            tabIndex={isDuplicate ? -1 : undefined}
            className="pointer-events-auto w-fit"
          >
            <TitleTag className="text-white text-xl md:text-2xl font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              {service.title}
            </TitleTag>
          </Link>

          <Link
            href="https://wa.me/966501206816"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isDuplicate ? -1 : undefined}
            className="pointer-events-auto w-full text-center py-3 bg-[#D4AF37] text-[#030b1c] font-bold rounded-xl transition-all duration-300 shadow-[0_5px_15px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_rgba(212,175,55,0.9)] hover:scale-105"
          >
            اطلب الخدمة الآن
          </Link>
        </div>
      </div>
    );
  };

  return (
    <section className="relative w-full py-16 overflow-hidden" dir="rtl">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(50%); }
        }
        .animate-ticker {
          display: flex;
          width: max-content;
          animation: ticker 35s linear infinite;
        }
        .ticker-container:hover .animate-ticker {
          animation-play-state: paused;
        }
      `,
        }}
      />

      <div className="container mx-auto px-4 mb-10 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-4">
          خدماتنا <span className="text-[#00BFFF]">الاحترافية</span>
        </h2>
        <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
      </div>

      <div className="ticker-container relative w-full overflow-hidden">
        <div className="animate-ticker gap-6 px-3">
          {servicesList.map((service, index) =>
            renderCard(service, `primary-${index}`, false)
          )}
          {servicesList.map((service, index) =>
            renderCard(service, `dup-${index}`, true)
          )}
        </div>
      </div>
    </section>
  );
}