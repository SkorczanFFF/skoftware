import Link from 'next/link';
import { useEffect, useState } from 'react';

import { CookieIcon } from '@/lib/shared/Icons';

import { useLocale } from '@/locale/LocaleContext';

const BUILD_YEAR = Number(process.env.BUILD_YEAR);

export default function BottomBar() {
  const { t } = useLocale();
  // The static HTML keeps its build year; the visitor's clock may be past it.
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <div className='gradient flex w-full items-center justify-between px-2 py-1 max-xsm:flex-col max-xsm:items-start max-xsm:gap-1'>
      <p className='text-[10px] uppercase tracking-widest text-white/90'>
        {t.footerCopyright.replace('{year}', String(year))}
      </p>
      <Link
        href='/cookies'
        className='flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/90 transition-colors duration-200 hover:text-white max-xsm:self-end'
      >
        <CookieIcon className='text-xs' aria-hidden='true' />
        {t.cookiePolicyTitle}
      </Link>
    </div>
  );
}
