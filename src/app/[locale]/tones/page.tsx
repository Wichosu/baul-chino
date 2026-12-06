import React from 'react';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { Info } from 'lucide-react';
import { routing } from '@/src/i18n/routing';
import { Hero } from '@/src/app/components/Hero';
import { ToneContour, ToneMatrix } from '@/src/app/components/Tones';
import { toneNumbers } from '@/src/app/constants/tones';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Tones.Metadata' });

  return {
    title: t('Title'),
    description: t('Description'),
    alternates: {
      canonical: '/tones',
      languages: {
        es: '/es/tones',
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations('Tones');

  return (
    <section className='my-6'>
      <Hero title={t('HeroTitle')}>{t('HeroMessage')}</Hero>

      <p className='my-6 flex max-w-[var(--measure)] items-start gap-3 rounded-xl border border-line bg-brass-tint p-4 text-lg text-ink'>
        <Info
          aria-hidden='true'
          className='mt-1 size-5 shrink-0 text-brass-deep'
        />
        <span>{t('Disclaimer')}</span>
      </p>

      <ToneMatrix />

      <section aria-labelledby='tones-legend' className='mt-6'>
        <h2
          id='tones-legend'
          className='mb-3 text-2xl font-medium text-ink'
        >
          {t('Legend.Title')}
        </h2>
        <ul className='m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-5'>
          {toneNumbers.map((tone) => (
            <li
              key={tone}
              className='rounded-lg border border-line bg-surface p-3'
            >
              <div className='flex items-center justify-between gap-2'>
                <h3 className='text-lg font-medium text-ink'>
                  {t(`Tone${tone}.Name`)}
                </h3>
                <ToneContour
                  tone={tone}
                  className='h-3 w-8 shrink-0 text-brass-deep'
                />
              </div>
              <p className='mt-1 text-base text-ink-2'>
                {t(`Tone${tone}.Description`)}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
