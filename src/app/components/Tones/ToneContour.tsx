import React from 'react';
import { ToneNumber } from '@/src/app/constants/tones';

// Pitch curves are drawn rather than typed so they do not depend on the font
// having the modifier letters (ˉ ˊ ˇ ˋ). `currentColor` lets the cell decide.
const contours: Record<ToneNumber, string> = {
  1: 'M2 6 H22',
  2: 'M2 10 C8 10 14 4 22 2',
  3: 'M2 3 C7 12 13 12 22 3',
  4: 'M2 2 C8 4 14 9 22 10',
  5: 'M5 8.5 H19',
};

type Props = {
  tone: ToneNumber;
  className?: string;
};

export function ToneContour({ tone, className }: Props) {
  return (
    <svg
      viewBox='0 0 24 12'
      fill='none'
      aria-hidden='true'
      focusable='false'
      className={className}
    >
      <path
        d={contours[tone]}
        stroke='currentColor'
        strokeWidth='2.5'
        strokeLinecap='round'
      />
    </svg>
  );
}
