import React from 'react';
import { Card } from '@/src/app/components/Card';
import { useTranslations } from 'next-intl';

type Props = {
  title: string;
  status: 'pending' | 'in-progress' | 'completed';
  children: React.ReactNode;
};

export function RoadmapItem({ title, status, children }: Props) {
  const t = useTranslations('Components.RoadmapItem');

  return (
    <Card as='li' margin='none'>
      <div className='text-lg flex h-full flex-col'>
        <strong className='block text-xl font-medium text-ink my-1'>
          {title}
        </strong>
        <div className='text-ink-2'>{children}</div>
        <p className='mt-1'>
          <strong className='font-medium'>{t('CurrentStatus')} </strong>
          {status === 'pending' && (
            <span className='text-ink-3 font-medium'>{t('Pending')}</span>
          )}
          {status === 'in-progress' && (
            <span className='text-brass-deep font-medium'>
              {t('InProgress')}
            </span>
          )}
          {status === 'completed' && (
            <span className='text-success font-medium'>{t('Completed')}</span>
          )}
        </p>
      </div>
    </Card>
  );
}
