import React from 'react';
import { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/src/i18n/routing';
import { mockTests } from '@/src/app/constants/mock-test-legacy/mock-test-legacy';
import { TestFetch } from '@/src/app/components/Test/TestFetch';
import { ListeningTrueFalseSkeleton } from '@/src/app/components/Test/ListeningTrueFalse';
import { TestHero } from '@/src/app/components/Test/TestHero';

export function generateStaticParams() {
  return mockTests.map(({ id }) => ({ test: id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; test: string }>;
}): Promise<Metadata> {
  const { locale, test } = await params;
  const t = await getTranslations({
    locale,
    namespace: 'HskMockTest.Metadata',
  });

  const mockTest = mockTests.find((entry) => entry.id === test);

  return {
    title: mockTest?.name ?? t('Title'),
    description: t('Description'),
    alternates: {
      canonical: `/hsk-mock-test/${test}`,
      languages: {
        es: `/es/hsk-mock-test/${test}`,
      },
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; test: string }>;
}) {
  const { locale, test } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <TestHero />
      <React.Suspense
        fallback={<ListeningTrueFalseSkeleton skeletonItems={5} />}
      >
        <TestFetch testId={test} />
      </React.Suspense>
    </>
  );
}
