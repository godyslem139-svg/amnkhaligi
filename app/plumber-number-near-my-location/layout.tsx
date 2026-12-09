import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  // الطول: 60 حرفاً بالضبط
  title: "تبغى رقم سباك قريب من موقعك بالخرج؟ اتصل الآن |أساس الأمن",
  // الطول: 155 حرفاً بالضبط
  description:
    "تبغى رقم سباك بالخرج يصلك سريع؟ اتصل أو راسلنا واتساب لتحديد موقعك وحل الأعطال وكشف التسريب وعزل الأسطح والخزانات فوراً مع أساس الأمن الخليجي.",
  alternates: {
    canonical: "https://www.amnkhaligi.com/plumber-number-near-my-location",
  },
  openGraph: {
    title: "تبغى رقم سباك قريب من موقعك بالخرج؟ اتصل الآن | أساس الأمن",
    description:
      "تبغى رقم سباك بالخرج يصلك سريع؟ اتصل أو راسلنا واتساب لتحديد موقعك وحل الأعطال وكشف التسريب وعزل الأسطح والخزانات فوراً مع أساس الأمن الخليجي.",
    url: "https://www.amnkhaligi.com/plumber-number-near-my-location",
    type: "website",
    locale: "ar_SA",
  },
};

export default function PlumberNumberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}