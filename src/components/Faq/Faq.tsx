import Head from 'next/head';
import React, { useRef, useState } from 'react';

import { gsap, ScrollTrigger } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/motion';
import {
  CloseIcon,
  CodeBracketIcon,
  LanguageIcon,
  MapPinOutlineIcon,
  ReceiptIcon,
  TagIcon,
  WrenchOutlineIcon,
} from '@/lib/shared/Icons';
import { useReveal } from '@/hooks/useReveal';
import { useSectionExit } from '@/hooks/useSectionExit';

import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';

import { useLocale } from '@/locale/LocaleContext';

type IconType = React.FC<React.SVGProps<SVGSVGElement>>;

const faqIconMap: Record<string, IconType> = {
  Tag: TagIcon,
  Receipt: ReceiptIcon,
  MapPin: MapPinOutlineIcon,
  Code: CodeBracketIcon,
  Wrench: WrenchOutlineIcon,
  Language: LanguageIcon,
};

// An answer follows its question in the markup (reading and Tab order), but
// `order` shows it between two rows: under its question's row, or over it
// (`up`) for the last row, so no answer opens below the grid. Worked out for
// each column count of the grid (2, md: 3); doubled so an answer never ties
// with a tile, as a tie falls back to markup order.
const answerSlot = (i: number, cols: number, count: number) => {
  const row = Math.floor(i / cols);
  const up = row > 0 && row === Math.ceil(count / cols) - 1;
  return { order: (up ? row : row + 1) * cols * 2 - 1, up };
};

/**
 * Questions as tiles; one answer at a time opens across the grid between two
 * rows, the open tile joined to it like a tab. Answers ship in the
 * SSR HTML (collapsed via `height: 0`) and the FAQPage JSON-LD mirrors them,
 * so crawlers read the Q&A without JS. Painted with the brand gradient
 * between two neighbours that are not: it takes CaseStudies' white arrow in,
 * and Portfolio below drips it out with a `gradient` one.
 */
export default function Faq(): React.JSX.Element {
  const { t } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const tilesRef = useRef<Array<HTMLDivElement | null>>([]);
  const panelsRef = useRef<Array<HTMLDivElement | null>>([]);
  const gridRef = useRef<HTMLDivElement>(null);

  useReveal(gridRef, { selector: '[data-faq-tile]', y: 16, z: -120 });
  useSectionExit(gridRef);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  // `from`: the height of the answer this one replaces in the same place, so
  // the panel there only resizes instead of closing and reopening.
  const openPanel = (i: number, from = 0) => {
    const panel = panelsRef.current[i];
    if (!panel) return;
    const text = panel.querySelector('[data-faq-text]');
    gsap.killTweensOf([panel, text]);
    gsap.set(panel, { height: 'auto', visibility: 'visible' });
    if (prefersReducedMotion()) {
      gsap.set(text, { opacity: 1, y: 0 });
      // Every tile below has its own depth trigger, measured against the
      // collapsed layout; an open answer moves them all.
      ScrollTrigger.refresh();
      return;
    }
    const full = panel.offsetHeight;
    gsap.fromTo(
      panel,
      { height: from },
      {
        height: full,
        duration: 0.5,
        ease: 'power3.out',
        onComplete: () => {
          gsap.set(panel, { height: 'auto' });
          ScrollTrigger.refresh();
        },
      },
    );
    gsap.fromTo(
      text,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', delay: 0.08 },
    );
  };

  const closePanel = (i: number, instant = false) => {
    const panel = panelsRef.current[i];
    if (!panel) return;
    const text = panel.querySelector('[data-faq-text]');
    gsap.killTweensOf([panel, text]);
    if (instant || prefersReducedMotion()) {
      gsap.set(panel, { height: 0, visibility: 'hidden' });
      if (!instant) ScrollTrigger.refresh();
      return;
    }
    gsap.set(panel, { height: panel.offsetHeight });
    gsap.to(panel, {
      height: 0,
      duration: 0.38,
      ease: 'power2.inOut',
      onComplete: () => {
        gsap.set(panel, { visibility: 'hidden' });
        ScrollTrigger.refresh();
      },
    });
    gsap.to(text, { opacity: 0, y: 6, duration: 0.25, ease: 'power1.in' });
  };

  // The column count, and with it where each answer opens, is CSS's to know.
  const samePlace = (a: number, b: number) => {
    const [x, y] = [panelsRef.current[a], panelsRef.current[b]];
    return (
      !!x && !!y && getComputedStyle(x).order === getComputedStyle(y).order
    );
  };

  const handleToggle = (i: number) => {
    const current = openIndex;
    setOpenIndex(current === i ? null : i);
    if (current === i) {
      closePanel(i);
    } else if (current === null) {
      openPanel(i);
    } else if (samePlace(current, i)) {
      const from = panelsRef.current[current]?.offsetHeight ?? 0;
      closePanel(current, true);
      openPanel(i, from);
    } else {
      closePanel(current);
      openPanel(i);
    }
  };

  const closeFromPanel = (i: number) => {
    handleToggle(i);
    tilesRef.current[i]?.querySelector('button')?.focus();
  };

  return (
    <Section
      id='faq'
      tone='gradient'
      arrow='white'
      className='pb-[100px] pt-[80px] md:pb-[130px] md:pt-[120px]'
    >
      <Head>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>

      <SectionTitle tone='light'>{t.faqSectionTitle}</SectionTitle>

      <div
        ref={gridRef}
        className='mx-auto -mb-3 grid w-full max-w-wide grid-cols-2 gap-x-3 px-6 md:-mb-5 md:grid-cols-3 md:gap-x-5 md:px-10'
      >
        {t.faqItems.map((item, i) => {
          const isOpen = openIndex === i;
          const Icon = faqIconMap[item.icon];
          const slot = answerSlot(i, 2, t.faqItems.length);
          const slotMd = answerSlot(i, 3, t.faqItems.length);
          return (
            <React.Fragment key={item.q}>
              <div
                ref={(el) => {
                  tilesRef.current[i] = el;
                }}
                data-faq-tile=''
                className={`relative pb-3 md:pb-5 ${isOpen ? `after:absolute after:inset-x-0 after:h-3 after:bg-primary-blue md:after:h-5 ${slot.up ? 'after:bottom-full' : 'after:bottom-0'} ${slotMd.up ? 'md:after:bottom-full' : 'md:after:bottom-0'}` : ''}`}
                style={{ order: i * 2 }}
              >
                <h3 className='h-full'>
                  <button
                    type='button'
                    id={`faq-header-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => handleToggle(i)}
                    className={`flex h-full min-h-34 w-full cursor-pointer flex-col justify-between gap-4 border p-4 text-left transition-colors duration-300 focus-visible:border-white md:min-h-38 md:p-6 ${isOpen ? 'border-primary-blue bg-primary-blue' : 'border-white/25 bg-primary-blue/20 hover:border-white/60 hover:bg-primary-blue/35'}`}
                  >
                    {Icon && (
                      <Icon
                        aria-hidden='true'
                        className='size-[22px] text-white md:size-[26px]'
                      />
                    )}
                    <span className='font-unica text-[17px] uppercase leading-[1.12] text-white md:text-xl lg:text-2xl'>
                      {item.q}
                    </span>
                  </button>
                </h3>
              </div>
              <div
                id={`faq-panel-${i}`}
                role='region'
                aria-labelledby={`faq-header-${i}`}
                ref={(el) => {
                  panelsRef.current[i] = el;
                }}
                className='order-(--faq-order) col-span-full overflow-hidden md:order-(--faq-order-md)'
                style={
                  {
                    height: 0,
                    visibility: 'hidden',
                    '--faq-order': slot.order,
                    '--faq-order-md': slotMd.order,
                  } as React.CSSProperties
                }
              >
                <div className='pb-3 md:pb-5'>
                  <div className='relative bg-primary-blue p-5.5 md:px-8 md:py-7 lg:px-10 lg:py-9'>
                    <div
                      data-faq-text=''
                      className='lg:grid lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-10'
                    >
                      <p
                        aria-hidden='true'
                        className='font-unica mb-2.5 pr-10 text-[21px] uppercase leading-[1.1] text-white md:text-2xl lg:mb-0 lg:pr-0 lg:text-[30px]'
                      >
                        {item.q}
                      </p>
                      <p className='max-w-[62ch] text-[15px] leading-relaxed text-white/90 md:text-lg lg:pr-14'>
                        {item.a}
                      </p>
                    </div>
                    <button
                      type='button'
                      aria-label={t.faqClose}
                      onClick={() => closeFromPanel(i)}
                      className='absolute right-2 top-2 flex size-11 cursor-pointer items-center justify-center text-2xl text-white/80 transition-colors duration-150 hover:text-white focus-visible:text-white md:right-4 md:top-4'
                    >
                      <CloseIcon aria-hidden='true' />
                    </button>
                  </div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </Section>
  );
}
