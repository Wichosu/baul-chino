import React from 'react';
import {
  Button,
  VolumeButton,
  DownloadButton,
} from '@/src/app/components/Button';
import { Play, Pause, RotateCcw, LoaderCircle } from 'lucide-react';
import { VisuallyHidden } from '@/src/app/components/VisuallyHidden';
import { AudioStatus, Translation } from './Audio.types';

type Props = {
  caption: string;
  downloadFilename?: string;
  downloadLabel?: string;
  currentTime: string;
  duration: string;
  handlePlayButtonClick: () => void;
  handleVolume: (volume: number) => void;
  audioStatus: AudioStatus;
  audioDuration: number;
  audioUrl: string;
  audioTimeTracker: number;
  onChangeAudioTimeTracker: (
    element: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  handleMouseClickRelease: () => void;
  handleKeyRelease: (event: React.KeyboardEvent) => void;
  handlePlayButtonKeyRelease: (event: React.KeyboardEvent) => void;
  translations: Translation;
};

export default function AudioBigScreen({
  handlePlayButtonClick,
  audioStatus,
  caption,
  downloadFilename,
  downloadLabel,
  currentTime,
  duration,
  audioDuration,
  audioTimeTracker,
  audioUrl,
  onChangeAudioTimeTracker,
  handleMouseClickRelease,
  handleKeyRelease,
  handlePlayButtonKeyRelease,
  handleVolume,
  translations,
}: Props) {
  return (
    <figure className='hidden md:flex items-center border border-line bg-brass-tint rounded-md w-fit my-2 py-2 px-4'>
      <Button
        type='yellow'
        onClick={handlePlayButtonClick}
        onKeyUp={handlePlayButtonKeyRelease}
        margin='none'
        padding='1'
      >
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
      <figcaption className='mx-2'>{caption}</figcaption>
      <time className='w-24 mr-2'>
        {currentTime} / {duration}
      </time>
      <input
        id='audioTrack'
        type='range'
        min='0'
        max={audioDuration}
        value={audioTimeTracker}
        onChange={onChangeAudioTimeTracker}
        onMouseUp={handleMouseClickRelease}
        onKeyUp={handleKeyRelease}
        className='accent-yellow-800 rounded mr-2'
      />
      <DownloadButton
        url={audioUrl}
        filename={downloadFilename ?? caption}
        aria-label={downloadLabel}
      />
      <VolumeButton handleVolume={handleVolume} />
    </figure>
  );
}
