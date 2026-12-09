import React from 'react';

import { COMPANY_NAME } from '@/lib/site';

/** Sets the company name in the display face wherever the prose mentions it. */
export function StyledText({ text }: { text: string }) {
  const idx = text.indexOf(COMPANY_NAME);
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span className='font-unica font-bold'>{COMPANY_NAME}</span>
      {text.slice(idx + COMPANY_NAME.length)}
    </>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className='mb-10'>
      <h2 className='font-unica mb-4 text-2xl font-bold tracking-tight text-primary-blue'>
        {title}
      </h2>
      <div className='space-y-3 text-base leading-relaxed text-primary-blue/70'>
        {children}
      </div>
    </div>
  );
}
