import React from 'react';
import Image from 'next/image';
import { Card } from '@/src/app/components/Card';
import { Button } from '@/src/app/components/Button';

type DownloadLink = {
  name: string;
  url: string;
};

type BookCardProps = {
  title: string;
  image: string;
  alt: string;
  fallbackImage?: string;
  downloadLinks: DownloadLink[];
};

// one row per level: cover on the left, every link for that level on the
// right. A three-column grid of tall cards buried the later levels.
export function BookCard({
  title,
  image,
  alt,
  fallbackImage,
  downloadLinks,
}: BookCardProps) {
  return (
    <Card as='div' margin='none' padding='2'>
      <div className='grid gap-4 sm:grid-cols-[9rem_1fr] sm:items-start'>
        <picture>
          {fallbackImage && <source srcSet={image} width={500} height={500} />}
          <Image
            src={fallbackImage || image}
            alt={alt}
            width={500}
            height={500}
            loading='lazy'
            className='object-contain mx-auto w-full max-w-[9rem] sm:mx-0'
          />
        </picture>
        <div>
          <h3 className='text-xl sm:text-2xl font-medium text-ink'>{title}</h3>
          <div className='flex flex-wrap gap-2 mt-3'>
            {downloadLinks.map((link, index) => (
              <Button
                // the textbook is the entry point; everything else is secondary
                type={index === 0 ? 'yellow' : 'warning'}
                as='link'
                href={link.url}
                target={link.url.startsWith('/') ? '_self' : '_blank'}
                margin='none'
                key={index}
                className='whitespace-normal'
              >
                {link.name}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
