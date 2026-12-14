import Image from 'next/image';
import React, { useRef, useState } from 'react';

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from '@/lib/shared/Icons';

import { useLocale } from '@/locale/LocaleContext';
import type { CaseStudyGalleryImage } from '@/locale/types';

const CONTROL_CLASS =
  'flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-white/25 text-xl text-white transition-colors duration-150 hover:border-orange hover:bg-orange focus-visible:border-orange';

export default function Gallery({
  images,
}: {
  images: CaseStudyGalleryImage[];
}) {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const shown = images[index];

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const step = (by: number) =>
    setIndex((i) => (i + by + images.length) % images.length);

  return (
    // Wider than the text column: the shots break out to the whole content width.
    <div className='max-w-none!'>
      <div className='-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-1 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0'>
        {images.map((image, i) => (
          <figure
            key={image.src}
            className={`cs-item w-[85%] shrink-0 snap-start md:w-auto ${i === 0 ? 'md:col-span-2' : ''}`}
          >
            <button
              type='button'
              onClick={() => open(i)}
              className='group block w-full cursor-zoom-in overflow-hidden border-2 border-raspberry/20 bg-primary-blue/3 transition-colors duration-150 hover:border-raspberry focus-visible:border-raspberry'
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes={
                  i === 0
                    ? '(min-width: 1100px) 1020px, (min-width: 768px) 100vw, 85vw'
                    : '(min-width: 1100px) 500px, (min-width: 768px) 50vw, 85vw'
                }
                className='block h-auto w-full transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none'
              />
            </button>
            {image.caption && (
              <figcaption className='mt-2 text-[13px] leading-snug tracking-wide text-primary-blue/50'>
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* A modal <dialog>: the focus trap, Escape and focus return come with it. */}
      <dialog
        ref={dialogRef}
        aria-label={shown.alt}
        data-lenis-prevent=''
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          else if (e.key === 'ArrowRight') step(1);
        }}
        className='inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col items-center justify-center gap-4 bg-primary-blue/95 p-4 text-white backdrop:bg-transparent open:flex md:gap-6 md:p-10'
      >
        <button
          type='button'
          onClick={() => dialogRef.current?.close()}
          aria-label={t.caseStudyGalleryClose}
          className={`${CONTROL_CLASS} absolute right-4 top-4 md:right-6 md:top-6`}
        >
          <CloseIcon aria-hidden='true' />
        </button>

        <figure className='flex max-w-full flex-col items-center'>
          <Image
            src={shown.src}
            alt={shown.alt}
            width={shown.width}
            height={shown.height}
            sizes='100vw'
            className='block h-auto max-h-[calc(100dvh-11rem)] w-auto max-w-full border-2 border-orange'
          />
          {shown.caption && (
            <figcaption
              aria-live='polite'
              className='mt-3 max-w-[70ch] text-center text-[13px] leading-snug tracking-wide text-white/70 md:text-[14px]'
            >
              {shown.caption}
            </figcaption>
          )}
        </figure>

        {images.length > 1 && (
          <div className='flex items-center gap-4'>
            <button
              type='button'
              onClick={() => step(-1)}
              aria-label={t.caseStudyGalleryPrev}
              className={CONTROL_CLASS}
            >
              <ChevronLeftIcon aria-hidden='true' />
            </button>
            <span className='font-unica min-w-[4ch] text-center text-sm tracking-wider text-white/60'>
              {index + 1} / {images.length}
            </span>
            <button
              type='button'
              onClick={() => step(1)}
              aria-label={t.caseStudyGalleryNext}
              className={CONTROL_CLASS}
            >
              <ChevronRightIcon aria-hidden='true' />
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
