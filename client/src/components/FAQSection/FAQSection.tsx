import { defaultLocale, getDictionary, Locale } from "@/lib/i18n";
import { getFaqItems } from "@/server/site/faq";

type FAQSectionProps = {
  locale?: Locale;
  titleAs?: "h1" | "h2";
};

export const FAQSection = async ({
  locale = defaultLocale,
  titleAs = "h2",
}: FAQSectionProps) => {
  const t = getDictionary(locale);
  const TitleTag = titleAs;
  const items = await getFaqItems(locale);

  return (
    <section className="bg-[#fff7ed] py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-sm font-black uppercase tracking-[0.22em] text-[#b91c1c]">
            {t.faq.eyebrow}
          </span>
          <TitleTag className="mt-3 text-4xl font-black text-[#211713] sm:text-5xl">
            {t.faq.title}
          </TitleTag>
        </div>

        <div className="divide-y divide-[#211713]/10 rounded-3xl bg-white shadow-sm ring-1 ring-black/5">
          {items.map((item) => (
            <article key={item.question} className="p-6 sm:p-8">
              <h3 className="text-xl font-black text-[#211713]">
                {item.question}
              </h3>
              <p className="mt-3 leading-7 text-[#5f4b3f]">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
