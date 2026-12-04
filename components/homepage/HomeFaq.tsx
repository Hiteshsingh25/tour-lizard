import { FaqList } from "@/components/home/FaqFinal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content/home";

/**
 * Questions, answered (#faq): reuses FaqList from components/home/FaqFinal.tsx.
 */
export function HomeFaq({ n }: { n: string }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="sec relative isolate bg-sandstone">
      <div className="wrap">
        <SectionHeading
          n={n}
          label="Questions, answered"
          id="faq-title"
          title="Questions, answered"
          note="Practical answers for planning your first Rajasthan journey."
          titleClass="max-w-[16ch]"
        />
        <div className="mt-10">
          <FaqList items={faqs} rowFx />
        </div>
      </div>
    </section>
  );
}
