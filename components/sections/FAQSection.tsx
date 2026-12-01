import {Section} from '@/components/layout/Section';
import {Accordion} from '@/components/ui/Accordion';
import {RichText} from '@/components/ui/RichText';
import {subCid} from '@/lib/utils/cid';
import type {SectionIntroView} from '@/types/common';
import type {Faq} from '@/types/misc';
import {SectionHeading} from './SectionHeading';

type FAQSectionProps = {id?: string; intro: SectionIntroView; faqs: Faq[]; tone?: 'default' | 'surface'; cid?: string};

/** Title column (368px) + accordion (Figma HOM-10). */
export function FAQSection({id = 'faq', intro, faqs, tone = 'default', cid}: FAQSectionProps) {
  const headingId = `${id}-title`;
  return (
    <Section id={id} labelledBy={headingId} tone={tone} cid={cid}>
      <div className="flex flex-col gap-10 lg:flex-row">
        <div className="lg:w-92 lg:shrink-0 [&_h2]:max-w-60">
          <SectionHeading id={headingId} eyebrow={intro.eyebrow} title={intro.title} intro={intro.intro} spacing="none" cid={subCid(cid, 1)} />
        </div>
        <Accordion
          className="flex-1"
          cid={subCid(cid, 2)}
          items={faqs.map((faq) => ({
            id: `${id}-${faq._id.replace(/\./g, '-')}`,
            title: faq.question,
            content: <RichText value={faq.answer} size="sm" />,
          }))}
        />
      </div>
    </Section>
  );
}
