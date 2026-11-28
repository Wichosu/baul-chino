import React from 'react';
import { Hero } from '@/src/app/components/Hero';
import {
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/src/app/components/Accordion';
import { Books } from '@/src/app/constants/hskaudio/hskaudiocollection';
import Audio from '@/src/app/components/Audio/Audio';
import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from '@/src/i18n/routing';
import { notFound } from 'next/navigation';
import { Button } from '../../components/Button';
import { LevelRail } from '../../components/LevelRail';
import { HskAudioDownloadBundles } from '@/src/app/constants/hskaudiodownload/hskaudiodownloadbundles';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HskAudios.Metadata' });

  return {
    title: t('Title'),
    description: t('Description'),
    alternates: {
      canonical: '/hsk-audios',
      languages: {
        es: '/es/hsk-audios',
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

  const t = await getTranslations('HskAudios');

  // "HSK 4上 TEXTBOOK" -> hsk-4a, "HSK 4上 WORKBOOK" -> hsk-4a-workbook
  const anchorFor = (title: string) => {
    const match = title.match(/^HSK (\d)([上下])? (TEXTBOOK|WORKBOOK)/);
    if (!match) return undefined;
    const part = match[2] ? (match[2] === '上' ? 'a' : 'b') : '';
    const book = match[3] === 'WORKBOOK' ? '-workbook' : '';
    return `hsk-${match[1]}${part}${book}`;
  };

  // the retired /hsk-audios-download page held these ZIPs; they now live on
  // the book they belong to
  const zips = new Map(
    HskAudioDownloadBundles.flatMap((bundle) =>
      bundle.files.map((file) => [file.title, file.url] as const)
    )
  );

  const levels: { name: string; href: string }[] = [];
  Books.forEach((book) => {
    const anchor = anchorFor(book.title);
    const level = book.title.match(/^HSK (\d)/)?.[1];
    if (!anchor || !level) return;
    if (levels.some((item) => item.name === `HSK ${level}`)) return;
    levels.push({ name: `HSK ${level}`, href: `#${anchor}` });
  });

  return (
    <>
      <Hero title={t('HeroTitle')}>
        <span className='block'>{t('HeroMessage1')}</span>
        <span className='block my-4'>{t('HeroMessage2')}</span>
      </Hero>
      <LevelRail label={t('JumpToLevel')} items={levels} />
      <AccordionRoot type='multiple' width='full'>
        {Books.map((book, index) => (
          <AccordionItem
            value={`book-${index}`}
            id={anchorFor(book.title)}
            marginY='2'
            key={`book-${index}`}
          >
            <AccordionTrigger>{book.title}</AccordionTrigger>
            <AccordionContent marginX='1'>
              {zips.has(book.title) && (
                <Button
                  as='link'
                  href={zips.get(book.title)!}
                  target='_blank'
                  type='yellow'
                  margin='none'
                  className='block w-fit whitespace-normal mb-3'
                >
                  {t('DownloadButton')}
                </Button>
              )}
              <AccordionRoot type='multiple' width='full' theme='quiet'>
                {book.lessons.map((lesson, index) => (
                  <AccordionItem
                    value={`unit-${index}`}
                    marginY='1'
                    key={`unit-${index}`}
                  >
                    <AccordionTrigger>{lesson.title}</AccordionTrigger>
                    <AccordionContent padding='2'>
                      {lesson.audioTracks.map((audioTrack, index) => (
                        <Audio
                          caption={`${book.title} - ${audioTrack.title}`}
                          audioUrl={audioTrack.url}
                          key={index}
                        />
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </AccordionRoot>
            </AccordionContent>
          </AccordionItem>
        ))}
      </AccordionRoot>
    </>
  );
}
