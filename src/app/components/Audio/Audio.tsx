'use client';
import React from 'react';
import { formatSeconds } from '@/src/app/utils/formats';
import AudioSmallScreen from './AudioSmallScreen';
import AudioBigScreen from './AudioBigScreen';
import { useTranslations } from 'next-intl';
import { AudioStatus, Translation } from './Audio.types';

type Props = {
  caption: string;
  audioUrl: string;
  downloadFilename?: string;
  downloadLabel?: string;
};

export default function Audio({
  caption,
  audioUrl,
  downloadFilename,
  downloadLabel,
}: Props) {
  const audioRef = React.useRef<HTMLAudioElement>(null!);
  const [audioStatus, setAudioStatus] = React.useState<AudioStatus>('loading');
  const [audioTimeTracker, setAudioTimeTracker] = React.useState(0);
  const [audioDuration, setAudioDuration] = React.useState(0);

  const currentTime = formatSeconds(audioTimeTracker, 'mm:ss');
  const duration = formatSeconds(audioDuration, 'mm:ss');

  const t = useTranslations('Components.Audio');

  const translations: Translation = {
    play: t('Play'),
    pause: t('Pause'),
    finished: t('Finished'),
    loading: t('Loading'),
  };

  function handlePlayButtonClick() {
    if (audioStatus === 'playing') {
      audioRef.current.pause();
      setAudioStatus('pause');
    }

    if (audioStatus === 'pause') {
      audioRef.current.play();
      setAudioStatus('playing');
    }

    if (audioStatus === 'finished') {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      setAudioStatus('playing');
    }
  }

  //Obtain audio duration from metadata
  React.useEffect(() => {
    function onLoadedMetadata() {
      setAudioDuration(audioRef.current.duration);
      setAudioStatus('pause');
    }

    const currentAudioRef = audioRef.current;

    currentAudioRef.addEventListener('loadedmetadata', onLoadedMetadata);

    if (currentAudioRef.readyState > 0) {
      onLoadedMetadata();
    }

    return () => {
      currentAudioRef.removeEventListener('loadedmetadata', onLoadedMetadata);
    };
  }, []);

  //Update the current time of the audio track
  React.useEffect(() => {
    const currentTimeAudioTrack = window.setInterval(() => {
      if (audioStatus === 'playing') {
        setAudioTimeTracker(audioRef.current.currentTime);
      }
    }, 1000);

    return () => {
      window.clearInterval(currentTimeAudioTrack);
    };
  }, [audioStatus]);

  function onChangeAudioTimeTracker(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const newAudioTimeTracker = parseInt(event.target.value);

    setAudioStatus('pause');
    setAudioTimeTracker(newAudioTimeTracker);

    audioRef.current.pause();
    audioRef.current.currentTime = newAudioTimeTracker;
  }

  function handleMouseClickRelease() {
    setAudioStatus('playing');
    audioRef.current.play();
  }

  function handleKeyRelease(event: React.KeyboardEvent) {
    const key = event.key;
    const validMovementKeys = [
      'ArrowRight',
      'ArrowLeft',
      'ArrowUp',
      'ArrowDown',
    ];

    if (validMovementKeys.includes(key)) {
      setAudioStatus('playing');
      audioRef.current.play();
    } else if (key === ' ') {
      event.preventDefault();
      handlePlayButtonClick();
    }
  }

  function handlePlayButtonKeyRelease(event: React.KeyboardEvent) {
    const key = event.key;

    if (key === 'ArrowRight' || key === 'ArrowLeft') {
      event.preventDefault();

      const step = key === 'ArrowRight' ? 1 : -1;

      const newTime = Math.min(
        Math.max(audioRef.current.currentTime + step, 0),
        audioRef.current.duration,
      );

      audioRef.current.currentTime = newTime;
      setAudioTimeTracker(newTime);
    }
  }

  //GET VOLUME AND FUNCTION TO HANDLE VOLUME
  function handleVolume(volume: number) {
    audioRef.current.volume = volume;
  }

  //UPDATE AUDIO STATUS WHEN MEDIA HAS ENDED
  React.useEffect(() => {
    function updateAudioStatus() {
      setAudioStatus('finished');
    }

    const currentAudioRef = audioRef.current;

    currentAudioRef.addEventListener('ended', updateAudioStatus);

    return () => {
      currentAudioRef.removeEventListener('ended', updateAudioStatus);
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} preload='metadata' src={audioUrl} />
      <AudioSmallScreen
        audioDuration={audioDuration}
        audioStatus={audioStatus}
        audioTimeTracker={audioTimeTracker}
        audioUrl={audioUrl}
        caption={caption}
        downloadFilename={downloadFilename}
        downloadLabel={downloadLabel}
        currentTime={currentTime}
        duration={duration}
        handlePlayButtonClick={handlePlayButtonClick}
        handleKeyRelease={handlePlayButtonKeyRelease}
        handlePlayButtonKeyRelease={handlePlayButtonKeyRelease}
        handleMouseClickRelease={handleMouseClickRelease}
        onChangeAudioTimeTracker={onChangeAudioTimeTracker}
        translations={translations}
      />
      <AudioBigScreen
        audioDuration={audioDuration}
        audioStatus={audioStatus}
        audioTimeTracker={audioTimeTracker}
        audioUrl={audioUrl}
        caption={caption}
        downloadFilename={downloadFilename}
        downloadLabel={downloadLabel}
        currentTime={currentTime}
        duration={duration}
        handlePlayButtonClick={handlePlayButtonClick}
        handleKeyRelease={handleKeyRelease}
        handlePlayButtonKeyRelease={handlePlayButtonKeyRelease}
        handleMouseClickRelease={handleMouseClickRelease}
        handleVolume={handleVolume}
        onChangeAudioTimeTracker={onChangeAudioTimeTracker}
        translations={translations}
      />
    </>
  );
}
