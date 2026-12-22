import React from 'react';
import { Button, DownloadButton } from '../Button';
import { LoaderCircle, Pause, Play, RotateCcw } from 'lucide-react';
import { AudioStatus, Translation } from './Audio.types';
import { VisuallyHidden } from '@/src/app/components/VisuallyHidden';

type Props = {
  caption: string;
  downloadFilename?: string;
  downloadLabel?: string;
  currentTime: string;
  duration: string;
  handlePlayButtonClick: () => void;
  audioStatus: AudioStatus;
  audioDuration: number;
  audioTimeTracker: number;
  audioUrl: string;
  onChangeAudioTimeTracker: (
    element: React.ChangeEvent<HTMLInputElement>
  ) => void;
  handleMouseClickRelease: () => void;
  handleKeyRelease: (event: React.KeyboardEvent) => void;
  handlePlayButtonKeyRelease: (event: React.KeyboardEvent) => void;
  translations: Translation;
};

export default function AudioSmallScreen({
  caption,
  downloadFilename,
  downloadLabel,
  currentTime,
  duration,
  handlePlayButtonClick,
  audioStatus,
  audioDuration,
  audioTimeTracker,
  audioUrl,
  onChangeAudioTimeTracker,
  handleMouseClickRelease,
  handleKeyRelease,
  handlePlayButtonKeyRelease,
  translations,
}: Props) {
  return (
    <figure className='md:hidden flex flex-col border border-line bg-brass-tint rounded-md w-fit my-2 py-2 px-2'>
      <div className='flex'>
        <figcaption className='mr-2'>{caption}</figcaption>
        <time>
          {currentTime} / {duration}
        </time>
      </div>
      <div className='flex items-center'>
        <Button type='yellow' onClick={handlePlayButtonClick} onKeyUp={handlePlayButtonKeyRelease} margin='none' padding='1'>
          {audioStatus === 'loading' && (
            <>
              <LoaderCircle className='animate-spin' />
              <VisuallyHidden>{translations.loading}</VisuallyHidden>
            </>
          )}
          {audioStatus === 'playing' && (
            <>
              <Pause />
              <VisuallyHidden>{translations.pause}</VisuallyHidden>
            </>
          )}
          {audioStatus === 'pause' && (
            <>
              <Play />
              <VisuallyHidden>{translations.play}</VisuallyHidden>
            </>
          )}
          {audioStatus === 'finished' && (
            <>
              <RotateCcw />
              <VisuallyHidden>{translations.finished}</VisuallyHidden>
            </>
          )}
        </Button>
        <input
          id='audioTrack'
          type='range'
          min='0'
          max={audioDuration}
          value={audioTimeTracker}
          onChange={onChangeAudioTimeTracker}
          onMouseUp={handleMouseClickRelease}
          onKeyDown={handleKeyRelease}
          className='accent-yellow-800 mx-2'
        />
        <DownloadButton
          url={audioUrl}
          filename={downloadFilename ?? caption}
          aria-label={downloadLabel}
        />
      </div>
    </figure>
  );
}
