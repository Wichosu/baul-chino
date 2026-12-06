import React from 'react';
import Link from 'next/link';
import { Card } from '@/src/app/components/Card';

type Props = {
  title: string;
  href: string;
  children: React.ReactNode;
};

// Shipped feature: the whole card is a link to the live page, so the roadmap
// doubles as a short index of the site.
export function RoadmapDoneItem({ title, href, children }: Props) {
  return (
    <Card as='li' margin='none'>
      <div className='text-lg flex h-full flex-col'>
        <Link
          href={href}
          className='text-xl font-medium text-ink underline decoration-line underline-offset-4 hover:text-brass-deep hover:decoration-brass'
        >
          {title}
        </Link>
        <p className='mt-1 text-ink-2'>{children}</p>
      </div>
    </Card>
  );
}
