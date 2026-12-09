import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "من نحن | أساس الأمن الخليجي للعزل وكشف التسربات في الخرج",
  description:
    "تعرف على شركة أساس الأمن الخليجي في الخرج: فريق متخصص في كشف تسربات المياه، عزل الأسطح والخزانات، الترميم والتنظيف بضمان معتمد حتى 10 سنوات.",
  alternates: { canonical: "https://www.amnkhaligi.com/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
