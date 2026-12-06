import 'server-only';
import { Metadata } from 'next';
import { categories, channels, languages } from '@/src/app/constants/channels';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { Hero } from '@/src/app/components/Hero';
import Filter from './components/Filter';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Channels.Metadata' });

  return {
    title: t('Title'),
    description: t('Description'),
    alternates: {
      canonical: '/canales',
      languages: {
        es: '/es/canales',
      },
    },
  };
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

  const t = await getTranslations('Channels');

  return (
    <>
      <Hero title={t('HeroTitle')}>
        <span style={{ display: 'block' }}>{t('HeroMessage1')}</span>
        <br />
        <span style={{ display: 'block' }}>{t('HeroMessage2')}</span>
      </Hero>
      <Filter
        FetchedCategories={categories}
        FetchedLanguages={languages}
        FetchedChannels={channels}
      />
    </>
  );
}
