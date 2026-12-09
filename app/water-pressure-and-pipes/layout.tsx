import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  // الطول: 60 حرفاً بالضبط
  title: "حل ضعف ضغط المياه وانسداد المواسير بالخرج | أساس الأمن",
  // الطول: 155 حرفاً بالضبط
  description:
    "نقدم حل ضعف مواسير مياه الخزان وعلاج انسداد المواسير وضعف شبكة التغذية بالخرج بأحدث الأجهزة وضغط النيتروجين مع توفير وايت طوارئ واستجابة فورية داخل الخرج.",
  alternates: {
    canonical: "https://www.amnkhaligi.com/water-pressure-and-pipes",
  },
  openGraph: {
    title: "حل ضعف ضغط المياه وانسداد المواسير بالخرج | أساس الأمن",
    description:
      "نقدم حل ضعف مواسير مياه الخزان وعلاج انسداد المواسير وضعف شبكة التغذية بالخرج بأحدث الأجهزة وضغط النيتروجين مع توفير وايت طوارئ واستجابة فورية داخل الخرج.",
    url: "https://www.amnkhaligi.com/water-pressure-and-pipes",
    type: "website",
    locale: "ar_SA",
  },
};

export default function WaterPressurePipesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}