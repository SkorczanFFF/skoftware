import React, { useRef, useState } from 'react';

import { useLocale } from '@/locale/LocaleContext';

interface PortfolioRailProps {
  ref: React.Ref<HTMLElement>;
  /** One per panel, in order. */
  names: string[];
  active: number | null;
  onSelect: (index: number) => void;
}

const KEY_STEP: Record<string, (i: number, last: number) => number> = {
  ArrowRight: (i) => i + 1,
  ArrowLeft: (i) => i - 1,
  Home: () => 0,
  End: (_, last) => last,
};

export default function PortfolioRail({
  ref,
  names,
  active,
  onSelect,
}: PortfolioRailProps): React.JSX.Element {
  const { t } = useLocale();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const last = names.length - 1;
  const current = active ?? 0;
  // One name at a time, so names of any length never meet.
  const named = hovered ?? current;

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const step = KEY_STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const next = Math.min(last, Math.max(0, step(index, last)));
    onSelect(next);
    buttons.current[next]?.focus();
  };

  return (
    <nav
      ref={ref}
      aria-label={t.portfolioRailLabel}
      className='absolute bottom-7 left-1/2 z-10 hidden w-[min(62rem,calc(100vw-12rem))] -translate-x-1/2 md:block'
      style={{ ['--progress' as string]: 0 }}
    >
      <ol
        className='grid items-end'
        style={{
          gridTemplateColumns: `repeat(${names.length}, minmax(0, 1fr))`,
        }}
      >
        {names.map((name, index) => (
          <li key={name}>
            <button
              ref={(el) => {
                buttons.current[index] = el;
              }}
              type='button'
              tabIndex={index === current ? 0 : -1}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => onSelect(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              // Touch never leaves a button, so a tapped name would stay open.
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHovered(index);
              }}
              onPointerLeave={() => setHovered(null)}
              className='font-unica flex w-full cursor-pointer justify-center pb-3 text-xs uppercase leading-tight tracking-wide whitespace-nowrap text-white/45 transition-colors duration-200 hover:text-white/80 focus-visible:text-white aria-[current=true]:text-white lg:text-base'
            >
              {/* The name may reach over the next column, which keeps its own clicks. */}
              <span aria-hidden='true' className='pointer-events-none'>
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                className={`pointer-events-none grid shrink-0 transition-[grid-template-columns,opacity] duration-300 ${
                  index === named
                    ? 'grid-cols-[1fr] opacity-100'
                    : 'grid-cols-[0fr] opacity-0'
                }`}
              >
                <span className='min-w-0 overflow-hidden'>
                  <span className='pl-2'>{name}</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      {/* Spans the first number's centre to the last's, so the fill meets each number. */}
      <div
        aria-hidden='true'
        className='relative h-0.5 bg-white/15'
        style={{ marginInline: `calc(100% / ${names.length * 2})` }}
      >
        <span
          className='absolute inset-0 origin-left bg-linear-to-r from-raspberry-bright to-orange-bright'
          style={{ transform: 'scaleX(var(--progress))' }}
        />
        {names.map((name, index) => (
          <span
            key={name}
            className={`absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 transition-colors duration-200 ${
              active !== null && index <= active
                ? 'bg-orange-bright'
                : 'bg-primary-blue ring-1 ring-white/30'
            }`}
            style={{ left: last > 0 ? `${(index / last) * 100}%` : '50%' }}
          />
        ))}
      </div>
    </nav>
  );
}
