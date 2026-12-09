import type { GetStaticProps } from 'next';
import Link from 'next/link';
import React from 'react';

import { fillSiteFacts } from '@/lib/site';

import Layout from '@/components/layout/Layout';
import { LegalSection, StyledText } from '@/components/Legal';
import Seo from '@/components/Seo';
import ExternalLink from '@/components/ui/ExternalLink';

import { yetAnotherWeatherTab as enPolicy } from '@/locale/data/en/privacy';
import { yetAnotherWeatherTab as plPolicy } from '@/locale/data/pl/privacy';
import { useLocale } from '@/locale/LocaleContext';
import type { PrivacyPolicy } from '@/locale/types';

export default function YetAnotherWeatherTabPrivacyPage({
  policy,
}: {
  policy: PrivacyPolicy;
}) {
  const { t } = useLocale();

  return (
    <Layout>
      <Seo templateTitle={policy.title} description={policy.description} />
      <main className='font-grotesk min-h-screen bg-white pt-[60px] text-primary-blue'>
        <section className='mx-auto max-w-4xl px-6 pb-24 pt-20 md:px-12'>
          <div className='mb-12 flex items-start gap-4'>
            <img
              src='/privacy/yet-another-weather-tab.png'
              alt=''
              width={128}
              height={128}
              className='w-12 shrink-0 md:w-20'
            />
            <div>
              <h1 className='font-unica text-4xl font-bold tracking-tight md:text-5xl'>
                {policy.title}
              </h1>
              <p className='mt-2 text-sm tracking-wide text-primary-blue/50'>
                {policy.lastUpdated}
              </p>
            </div>
          </div>

          <p className='mb-12 text-base leading-relaxed text-primary-blue/70'>
            <StyledText text={fillSiteFacts(policy.intro)} />
          </p>

          {policy.sections.map((section) => (
            <LegalSection key={section.title} title={section.title}>
              {section.body.map((text) => (
                <p key={text}>
                  <StyledText text={fillSiteFacts(text)} />
                </p>
              ))}
              {section.list && (
                <ul className='list-inside list-disc space-y-2 pl-2'>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.links && (
                <ul className='space-y-1'>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <ExternalLink
                        href={link.href}
                        label={link.label}
                        className='font-medium text-raspberry underline-offset-2 hover:underline'
                      >
                        {link.label}
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              )}
            </LegalSection>
          ))}

          <div className='mt-16 border-t-2 border-primary-blue/10 pt-8'>
            <Link
              href='/'
              className='inline-flex items-center gap-2 text-sm font-medium text-raspberry transition-colors duration-200 hover:text-orange-dark'
            >
              &larr; {t.cookiePolicyBackHome}
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<{
  policy: PrivacyPolicy;
}> = async ({ locale }) => ({
  props: { policy: locale === 'en' ? enPolicy : plPolicy },
});
