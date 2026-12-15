import React from 'react';

import { DownloadIcon, GithubIcon, GlobalIcon } from '@/lib/shared/Icons';
import { GITHUB_URL } from '@/lib/site';

import ExternalLink from '@/components/ui/ExternalLink';

import { useLocale } from '@/locale/LocaleContext';

interface PortfolioOtherProjectsProps {
  short?: boolean;
  inert?: boolean;
}

const LINK_CLASS =
  'flex items-center gap-2 border-2 border-orange px-3 py-1.5 font-unica text-sm uppercase leading-none tracking-wider text-white/85 transition-colors duration-150 hover:bg-orange hover:text-white';
const LINK_ICONS = { download: DownloadIcon, live: GlobalIcon };

/** The portfolio's last panel: smaller projects without a screenshot, then every repository on GitHub. */
export default function PortfolioOtherProjects({
  short,
  inert,
}: PortfolioOtherProjectsProps): React.JSX.Element {
  const { t } = useLocale();

  const titleSize = short
    ? 'text-xl md:text-2xl lg:text-3xl'
    : 'text-2xl md:text-3xl lg:text-4xl';
  // A short desktop viewport keeps the names, the text and the links.
  const unlessShort = short ? 'md:hidden' : '';

  return (
    <article inert={inert} className='flex w-full flex-col pb-[80px] md:pb-0'>
      <h3
        className={`font-unica gradient self-start px-4 py-1 font-normal ${titleSize}`}
      >
        {t.portfolioOtherTitle}
      </h3>
      <p className={`mt-3 text-[15px] font-light text-white/80 ${unlessShort}`}>
        {t.portfolioOtherIntro}
      </p>

      <ul
        className={`border-2 border-orange bg-primary-blue ${short ? 'mt-3' : 'mt-4'}`}
      >
        {t.sideProjects.map((project) => {
          const LinkIcon = project.link && LINK_ICONS[project.link.kind];
          return (
            <li
              key={project.git}
              className={`flex flex-col gap-1 not-last:border-b-2 not-last:border-orange/40 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-6 ${short ? 'px-3 py-2' : 'p-4 md:px-5'}`}
            >
              <h4
                className={`font-unica uppercase tracking-wide text-white md:self-center ${short ? 'text-lg' : 'text-xl'}`}
              >
                {project.title}
              </h4>
              {/* Beside the name on desktop, under the text on a phone. */}
              <div className='order-last mt-2 flex gap-2 md:order-none md:col-start-2 md:row-start-1 md:mt-0'>
                {project.link && LinkIcon && (
                  <ExternalLink
                    href={project.link.href}
                    label={`${project.title}: ${project.link.label}`}
                    className={LINK_CLASS}
                  >
                    <LinkIcon aria-hidden='true' />
                    {project.link.label}
                  </ExternalLink>
                )}
                <ExternalLink
                  href={project.git}
                  label={`${project.title}: ${t.portfolioRepo}`}
                  className={LINK_CLASS}
                >
                  <GithubIcon aria-hidden='true' />
                  {t.portfolioRepo}
                </ExternalLink>
              </div>
              <p
                className={`font-light text-white/80 text-pretty md:col-span-2 ${short ? 'text-[14px] leading-[1.35]' : 'text-[15px] leading-[1.4] md:mt-1'}`}
              >
                {project.description}
              </p>
              <p
                className={`mt-1 text-[13px] tracking-wide text-gray-400 md:col-span-2 ${unlessShort}`}
              >
                {project.technos}
              </p>
            </li>
          );
        })}
      </ul>

      <ExternalLink
        href={GITHUB_URL}
        label={t.portfolioOtherAll}
        className={`font-unica flex items-center gap-2 self-start ${short ? 'mt-2' : 'mt-5'} text-sm uppercase tracking-wider text-orange-bright transition-colors duration-150 hover:text-white md:text-base`}
      >
        <GithubIcon aria-hidden='true' />
        {t.portfolioOtherAll} →
      </ExternalLink>
    </article>
  );
}
