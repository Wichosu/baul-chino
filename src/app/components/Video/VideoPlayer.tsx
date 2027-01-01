'use client';

import React from 'react';

type Props = {
  src: string;
  title: string;
};

export function VideoPlayer({ src, title }: Props) {
  function handlePlay(event: React.SyntheticEvent<HTMLVideoElement>) {
    const current = event.currentTarget;

    document.querySelectorAll('video').forEach((video) => {
      if (video !== current && !video.paused) {
        video.pause();
      }
    });
  }

  return (
    <video
      src={src}
      title={title}
      aria-label={title}
      controls
      preload='metadata'
      playsInline
      onPlay={handlePlay}
      className='block aspect-video w-full rounded-md border border-line bg-ink'
    />
  );
}
