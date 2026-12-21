import React from 'react';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/src/i18n/routing';
import { RoadmapDoneItem, RoadmapItem } from '@/src/app/components/Roadmap';

// What is live today, in the order it appears on the page. Each entry links to
// the page that proves it.
const doneItems = [
  { key: 'Hsk3Books', href: '/new-hsk-books-2026' },
  { key: 'Hsk3Audio', href: '/new-hsk-audios-2026' },
  { key: 'Hsk2Content', href: '/libros-hsk' },
  { key: 'MockTests', href: '/new-hsk-mock-test-2026' },
  { key: 'Hanzi', href: '/hanzi' },
  { key: 'TonePractice', href: '/tones' },
  { key: 'Templates', href: '/plantillas' },
  { key: 'Channels', href: '/canales' },
  { key: 'Anki', href: '/mazos-anki' },
] as const;

// What is not there yet, and how far along it is.
const missingItems = [
  { key: 'ConsonantTable', status: 'pending' },
  { key: 'WorkbookAudio', status: 'in-progress' },
  { key: 'MoreMockTests', status: 'pending' },
  { key: 'AnswerKeys', status: 'pending' },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Roadmap.Metadata' });

  return {
    title: t('Title'),
    description: t('Description'),
    alternates: {
      canonical: '/roadmap',
      languages: {
        es: '/es/roadmap',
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

  const t = await getTranslations('Roadmap');

  return (
    <section className='my-6'>
      <h1 className='text-3xl text-center font-medium mb-2'>{t('Title')}</h1>
      <p className='text-lg text-center mb-8 max-w-3xl mx-auto'>
        {t('Paragraph')}
      </p>

      <section aria-labelledby='roadmap-done'>
        <h2 id='roadmap-done' className='text-2xl font-medium text-ink mb-3'>
          {t('Done.Title')}
        </h2>
        <ul className='grid gap-4 sm:grid-cols-2'>
          {doneItems.map(({ key, href }) => (
            <RoadmapDoneItem
              key={key}
              title={t(`Done.${key}.Title`)}
              href={href}
            >
              {t(`Done.${key}.Description`)}
            </RoadmapDoneItem>
          ))}
        </ul>
      </section>

      <section aria-labelledby='roadmap-missing' className='mt-10'>
        <h2 id='roadmap-missing' className='text-2xl font-medium text-ink mb-3'>
          {t('Missing.Title')}
        </h2>
        <ul className='grid gap-4 sm:grid-cols-2'>
          {missingItems.map(({ key, status }) => (
            <RoadmapItem key={key} title={t(`Missing.${key}.Title`)} status={status}>
              {t(`Missing.${key}.Description`)}
            </RoadmapItem>
          ))}
        </ul>
      </section>
    </section>
  );
}
