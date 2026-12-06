import React from 'react';
import { mockTests } from '@/src/app/constants/mock-test-legacy/mock-test-legacy';
import { MockTestCard } from './MockTestCard';

export function MockTestCardFetch() {
  const tests = mockTests.filter(
    (mockTest) => mockTest.hsk_level?.level === 'HSK 1'
  );

  return (
    <>
      <MockTestCard title='HSK 1' tests={tests} />
    </>
  );
}
