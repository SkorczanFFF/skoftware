import Link from 'next/link';
import React from 'react';

import { CookieIcon } from '@/lib/shared/Icons';
import { fillSiteFacts, SITE_DOMAIN } from '@/lib/site';

import { COOKIE_DAYS, showCookiePreferences } from '@/components/CookieConsent';
import Layout from '@/components/layout/Layout';
import { LegalSection, StyledText } from '@/components/Legal';
import Seo from '@/components/Seo';

import { useLocale } from '@/locale/LocaleContext';

export default function CookiesPage() {
  const { t } = useLocale();

  const cookieTable = [
    {
      name: t.cookiePolicyCookieCC,
      provider: SITE_DOMAIN,
      purpose: t.cookiePolicyCookieCCPurpose,
      category: t.cookieNecessaryTitle,
      type: t.cookieTypeHttp,
      duration: t.cookieDurationDays.replace('{days}', String(COOKIE_DAYS)),
    },
    {
      name: t.cookiePolicyCookieVercelAnalytics,
      provider: 'Vercel Inc.',
      purpose: t.cookiePolicyCookieVercelAnalyticsPurpose,
      category: t.cookieAnalyticsTitle,
      type: t.cookieTypeScript,
      duration: t.cookieDurationSession,
    },
    {
      name: t.cookiePolicyCookieVercelSpeed,
      provider: 'Vercel Inc.',
      purpose: t.cookiePolicyCookieVercelSpeedPurpose,
      category: t.cookieAnalyticsTitle,
      type: t.cookieTypeScript,
      duration: t.cookieDurationSession,
    },
  ];

  const rights = [
    t.cookiePolicyRightAccess,
    t.cookiePolicyRightRectification,
    t.cookiePolicyRightErasure,
    t.cookiePolicyRightRestriction,
    t.cookiePolicyRightPortability,
    t.cookiePolicyRightObject,
    t.cookiePolicyRightWithdraw,
    t.cookiePolicyRightComplaint,
  ];

  return (
    <Layout>
      <Seo templateTitle={t.cookiePolicyTitle} />
      <main className='font-grotesk min-h-screen bg-white pt-[60px] text-primary-blue'>
        <section className='mx-auto max-w-4xl px-6 pb-24 pt-20 md:px-12'>
          <div className='mb-12 flex items-start gap-4'>
            <CookieIcon className='shrink-0 text-4xl text-raspberry md:text-[80px]' />
            <div>
              <h1 className='font-unica text-4xl font-bold tracking-tight md:text-5xl'>
                {t.cookiePolicyTitle}
              </h1>
              <p className='mt-2 text-sm tracking-wide text-primary-blue/50'>
                {t.cookiePolicyLastUpdated}
              </p>
            </div>
          </div>

          <p className='mb-12 text-base leading-relaxed text-primary-blue/70'>
            <StyledText text={fillSiteFacts(t.cookiePolicyIntro)} />
          </p>

          <LegalSection title={t.cookiePolicyWhatAreCookiesTitle}>
            <p>{t.cookiePolicyWhatAreCookies}</p>
          </LegalSection>

          <LegalSection title={t.cookiePolicyControllerTitle}>
            <p>
              <StyledText text={fillSiteFacts(t.cookiePolicyController)} />
            </p>
          </LegalSection>

          <LegalSection title={t.cookiePolicyCookiesWeUseTitle}>
            <p className='mb-6'>{t.cookiePolicyCookiesWeUseIntro}</p>
            <div className='overflow-x-auto rounded-[3px] border-2 border-raspberry/20'>
              <table className='w-full min-w-[640px] text-left text-sm'>
                <thead>
                  <tr className='border-b-2 border-raspberry/20 bg-primary-blue text-white'>
                    <th scope='col' className='px-4 py-3 font-medium'>
                      {t.cookiePolicyTableName}
                    </th>
                    <th scope='col' className='px-4 py-3 font-medium'>
                      {t.cookiePolicyTableProvider}
                    </th>
                    <th scope='col' className='px-4 py-3 font-medium'>
                      {t.cookiePolicyTablePurpose}
                    </th>
                    <th scope='col' className='px-4 py-3 font-medium'>
                      {t.cookiePolicyTableCategory}
                    </th>
                    <th scope='col' className='px-4 py-3 font-medium'>
                      {t.cookiePolicyTableType}
                    </th>
                    <th scope='col' className='px-4 py-3 font-medium'>
                      {t.cookiePolicyTableDuration}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cookieTable.map((cookie, i) => (
                    <tr
                      key={cookie.name}
                      className={`border-b border-primary-blue/10 ${i % 2 === 0 ? 'bg-white' : 'bg-primary-blue/3'}`}
                    >
                      <td className='px-4 py-3 font-medium'>{cookie.name}</td>
                      <td className='px-4 py-3 text-primary-blue/60'>
                        {cookie.provider}
                      </td>
                      <td className='px-4 py-3 text-primary-blue/70'>
                        {cookie.purpose}
                      </td>
                      <td className='px-4 py-3'>
                        <span
                          className={`inline-block rounded-[3px] px-2 py-0.5 text-xs font-medium ${
                            cookie.category === t.cookieNecessaryTitle
                              ? 'bg-orange/10 text-orange'
                              : 'bg-raspberry/10 text-raspberry'
                          }`}
                        >
                          {cookie.category}
                        </span>
                      </td>
                      <td className='px-4 py-3 text-primary-blue/60'>
                        {cookie.type}
                      </td>
                      <td className='px-4 py-3 text-primary-blue/60'>
                        {cookie.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </LegalSection>

          <LegalSection title={t.cookiePolicyLegalBasisTitle}>
            <p>{t.cookiePolicyLegalBasis}</p>
          </LegalSection>

          <LegalSection title={t.cookiePolicyManageTitle}>
            <p className='mb-4'>{t.cookiePolicyManage}</p>
            <button
              type='button'
              onClick={showCookiePreferences}
              className='mb-6 inline-flex items-center gap-2 rounded-[3px] border-2 border-raspberry bg-raspberry px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-orange-dark'
            >
              <CookieIcon className='text-lg' />
              {t.cookiePolicyResetButton}
            </button>
            <p>{t.cookiePolicyManageBrowser}</p>
          </LegalSection>

          <LegalSection title={t.cookiePolicyThirdPartyTitle}>
            <p>{t.cookiePolicyThirdParty}</p>
          </LegalSection>

          <LegalSection title={t.cookiePolicyRightsTitle}>
            <p className='mb-4'>{t.cookiePolicyRightsIntro}</p>
            <ul className='mb-4 list-inside list-disc space-y-2 pl-2 text-primary-blue/70'>
              {rights.map((right) => (
                <li key={right}>{right}</li>
              ))}
            </ul>
            <p>{fillSiteFacts(t.cookiePolicyRightsOutro)}</p>
          </LegalSection>

          <LegalSection title={t.cookiePolicyTransfersTitle}>
            <p>{t.cookiePolicyTransfers}</p>
          </LegalSection>

          <LegalSection title={t.cookiePolicyChangesTitle}>
            <p>{t.cookiePolicyChanges}</p>
          </LegalSection>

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
