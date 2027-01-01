import { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/src/i18n/routing';
import { Link } from '@/src/i18n/navigation';
import { Hero } from '@/src/app/components/Hero';
import { LevelRail } from '@/src/app/components/LevelRail';
import {
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/src/app/components/Accordion';
import { VideoPlayer } from '@/src/app/components/Video/VideoPlayer';
import { bonusVideoLevels } from '@/src/app/constants/new-hsk-videos-2026';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: 'NewHskVideos2026.Metadata',
  });

  return {
    title: t('Title'),
    description: t('Description'),
    alternates: {
      canonical: '/new-hsk-videos-2026',
      languages: {
        es: '/es/new-hsk-videos-2026',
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

  const t = await getTranslations('NewHskVideos2026');

  return (
    <>
      <Hero title={t('HeroTitle')}>
        <span className='block'>{t('HeroMessage1')}</span>
        <span className='block mt-4'>
          {t('HeroMessage2')}{' '}
          <Link
            href='/new-hsk-books-2026'
            className='font-medium text-brass-deep underline underline-offset-2 hover:text-brass'
          >
            {t('BooksLink')}
          </Link>
        </span>
      </Hero>
      <LevelRail
        label={t('JumpToLevel')}
        items={bonusVideoLevels.map((level) => ({
          name: level.name,
          href: `#${level.id}`,
        }))}
      />
      <AccordionRoot type='multiple' width='full'>
        {bonusVideoLevels.map((level) => (
          <AccordionItem
            value={level.id}
            id={level.id}
            marginY='2'
            key={level.id}
          >
            <AccordionTrigger>{level.name}</AccordionTrigger>
            <AccordionContent marginX='1' padding='2'>
              <div className='flex flex-col gap-6'>
                {level.videos.map((video) => {
                  const lessonLabel = t('Lesson', {
                    number: video.lesson,
                  });
                  const videoTitle = `${level.name} · ${lessonLabel}`;

                  return (
                    <figure key={video.lesson} className='m-0 max-w-4xl'>
                      <figcaption className='mb-2 text-xl font-medium text-ink'>
                        {lessonLabel}
                      </figcaption>
                      <VideoPlayer src={video.url} title={videoTitle} />
                    </figure>
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </AccordionRoot>
    </>
  );
}
