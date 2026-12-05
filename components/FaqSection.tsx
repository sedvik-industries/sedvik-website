import Link from "next/link";

export type SimpleFaq = {
  question: string;
  answer: string;
  category?: string;
};

export default function FaqSection({
  faqs,
  title = "FREQUENTLY ASKED QUESTIONS",
  eyebrow = "Technical & Buying FAQs",
  showViewAll = false,
  id = "faq",
}: {
  faqs: SimpleFaq[];
  title?: string;
  eyebrow?: string;
  showViewAll?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="bg-white dark:bg-[#0A0A0A] py-20 lg:py-24 border-t border-slate-200 dark:border-[#1F2937]"
      aria-labelledby={`${id}-heading`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                {eyebrow}
              </span>
            </div>
            <h2
              id={`${id}-heading`}
              className="font-display text-4xl lg:text-6xl text-slate-900 dark:text-white leading-none"
            >
              {title}
            </h2>
          </div>
          {showViewAll && (
            <Link
              href="/faq"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-xs font-bold tracking-widest uppercase transition-colors"
            >
              View All FAQs →
            </Link>
          )}
        </div>

        <div className="divide-y divide-slate-200 dark:divide-[#1F2937] border-y border-slate-200 dark:border-[#1F2937]">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex items-center justify-between gap-6 cursor-pointer list-none font-semibold text-slate-900 dark:text-white text-base lg:text-lg hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 w-7 h-7 border border-slate-200 dark:border-[#1F2937] flex items-center justify-center text-blue-600 dark:text-blue-400 font-mono text-sm group-open:rotate-45 transition-transform"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 pr-10 text-slate-600 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
