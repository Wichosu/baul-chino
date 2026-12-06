import React from 'react';
import { TestClient } from './TestClient';
import { Test } from './Test.types';
import { mockTestData } from '@/src/app/constants/mock-test-legacy/mock-test-legacy';
import { getTranslations } from 'next-intl/server';

type Props = {
  testId: string;
};

function sortByNumber<T extends { questionNumber: string }>(rows: T[]): T[] {
  return [...rows].sort(
    (a, b) => parseInt(a.questionNumber) - parseInt(b.questionNumber)
  );
}

export async function TestFetch({ testId }: Props) {
  const t = await getTranslations('Test');
  const data = mockTestData[testId];

  const test: Test = {
    level: 'hsk1',
    flowOrder: [
      'listeningTrueFalse',
      'listeningMatchImageAudio',
      'listeningMatchImageAudioSingleImage',
      'listeningSelectPhrase',
      'readingTrueFalse',
      'readingMatchImage',
    ],
    listeningTrueFalse: sortByNumber(data?.listeningTrueFalse ?? []),
    listeningMatchImageAudio: sortByNumber(data?.listeningMatchImageAudio ?? []),
    listeningMatchImageAudioSingleImage: sortByNumber(
      data?.listeningMatchImageAudioSingleImage ?? []
    ),
    listeningSelectPhrase: sortByNumber(data?.listeningSelectPhrase ?? []),
    readingTrueFalse: sortByNumber(data?.readingTrueFalse ?? []),
    readingMatchImage: sortByNumber(data?.readingMatchImage ?? []).map(
      (question) => ({
        ...question,
        image: question.image
          ? {
              image: question.image.image,
              imageFallback: question.image.imageFallback,
              //alt is a jsonb column, so only a plain string reaches the img
              alt:
                typeof question.image.alt === 'string'
                  ? question.image.alt
                  : t('ImageAltMissing'),
            }
          : {
              image: 'Error fetching image please refresh the page',
              imageFallback: 'Error fetching image please refresh the page',
              alt: t('ImageAltFallback'),
            },
      })
    ),
  };

  return (
    <>
      <TestClient test={test} />
    </>
  );
}
