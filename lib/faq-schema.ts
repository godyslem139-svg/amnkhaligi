export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildFaqSchema(faqs: FaqEntry[] = []) {
  const validFaqs = faqs.filter(
    (item) => item?.question?.trim() && item?.answer?.trim()
  );

  if (validFaqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: validFaqs.map((item) => ({
      "@type": "Question",
      name: item.question.trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.trim(),
      },
    })),
  };
}