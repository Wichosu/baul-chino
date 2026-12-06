'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { Pause, Play } from 'lucide-react';
import {
  toneClipUrl,
  toneNumbers,
  toneVowelDisplay,
  toneVowels,
  toneVoices,
  ToneNumber,
  ToneVoice,
  ToneVowelId,
} from '@/src/app/constants/tones';
import { ToneContour } from './ToneContour';

type Clip = {
  vowel: ToneVowelId;
  tone: ToneNumber;
};

export function ToneMatrix() {
  const t = useTranslations('Tones');
  const audioRef = React.useRef<HTMLAudioElement>(null);
  // remaining clips of a row play; empty when only one cell is playing
  const queueRef = React.useRef<Clip[]>([]);

  const [voiceId, setVoiceId] = React.useState<ToneVoice['id']>(toneVoices[0].id);
  const [active, setActive] = React.useState<Clip | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [rowPlaying, setRowPlaying] = React.useState<ToneVowelId | null>(null);

  const voice = toneVoices.find((entry) => entry.id === voiceId) ?? toneVoices[0];

  const start = React.useCallback(
    (clip: Clip) => {
      const audio = audioRef.current;
      if (!audio) return;
      const url = toneClipUrl(voice, clip.vowel, clip.tone);
      if (audio.getAttribute('src') !== url) {
        audio.setAttribute('src', url);
      }
      audio.currentTime = 0;
      setActive(clip);
      setIsPlaying(true);
      void audio.play().catch(() => setIsPlaying(false));
    },
    [voice]
  );

  const stop = () => {
    queueRef.current = [];
    audioRef.current?.pause();
    setActive(null);
    setIsPlaying(false);
    setRowPlaying(null);
  };

  const selectVoice = (nextId: ToneVoice['id']) => {
    if (nextId === voiceId) return;
    stop();
    setVoiceId(nextId);
    setActive(null);
    setIsPlaying(false);
  };

  const toggleCell = (vowel: ToneVowelId, tone: ToneNumber) => {
    const audio = audioRef.current;
    queueRef.current = [];
    setRowPlaying(null);

    if (active?.vowel === vowel && active.tone === tone) {
      if (isPlaying) {
        audio?.pause();
      } else {
        if (audio) {
          audio.currentTime = 0;
          void audio.play().catch(() => setIsPlaying(false));
        }
      }
      return;
    }

    start({ vowel, tone });
  };

  const toggleRow = (vowel: ToneVowelId) => {
    if (rowPlaying === vowel && isPlaying) {
      stop();
      return;
    }

    const clips = toneNumbers.map((tone) => ({ vowel, tone }));
    queueRef.current = clips.slice(1);
    setRowPlaying(vowel);
    start(clips[0]);
  };

  const handleEnded = () => {
    const next = queueRef.current.shift();
    if (next) {
      start(next);
      return;
    }
    setIsPlaying(false);
    setActive(null);
    setRowPlaying(null);
  };

  const status = !active
    ? t('Status.Idle')
    : isPlaying
      ? t('Status.Playing', {
          vowel: toneVowelDisplay(active.vowel),
          tone: t(`Tone${active.tone}.Name`),
        })
      : t('Status.Paused');

  return (
    <div className='flex flex-col gap-5'>
      <audio
        ref={audioRef}
        preload='none'
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
        className='hidden'
      />

      <div className='flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between'>
        <span id='tone-voice-label' className='text-lg font-medium text-ink'>
          {t('Voice.Label')}
        </span>
        <div
          role='radiogroup'
          aria-labelledby='tone-voice-label'
          className='flex flex-col gap-1 rounded-lg bg-paper p-1 sm:flex-row sm:flex-wrap sm:items-center'
        >
          {toneVoices.map((entry) => {
            const selected = entry.id === voiceId;
            const name = entry.id === 'tts' ? t('Voice.Tts') : t('Voice.Owner');
            return (
              <label
                key={entry.id}
                className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-md px-3 text-lg transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink sm:w-auto sm:justify-start ${
                  entry.available ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
                } ${
                  selected
                    ? 'bg-brass text-white'
                    : 'text-ink hover:bg-brass-tint'
                }`}
              >
                <input
                  type='radio'
                  name='tone-voice'
                  value={entry.id}
                  checked={selected}
                  disabled={!entry.available}
                  onChange={() => selectVoice(entry.id)}
                  className='sr-only'
                />
                <span>{name}</span>
                {!entry.available && (
                  <span className='rounded-full border border-current px-2 py-0.5 text-xs uppercase tracking-wide'>
                    {t('Voice.Soon')}
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </div>

      <ul className='m-0 list-none divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface p-0'>
        {toneVowels.map((vowel) => {
          const rowActive = rowPlaying === vowel.id;
          return (
            <li
              key={vowel.id}
              className='grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 p-3 sm:grid-cols-[auto_1fr_auto]'
            >
              <span className='text-3xl font-medium leading-none text-ink'>
                {vowel.display}
              </span>

              <button
                type='button'
                onClick={() => toggleRow(vowel.id)}
                aria-label={
                  rowActive && isPlaying
                    ? t('Matrix.StopRow', { vowel: vowel.display })
                    : t('Matrix.PlayRow', { vowel: vowel.display })
                }
                className={`flex min-h-11 min-w-11 items-center justify-center rounded-md border transition-colors sm:order-3 ${
                  rowActive && isPlaying
                    ? 'border-brass bg-brass text-white hover:bg-brass-deep'
                    : 'border-line bg-paper text-ink hover:bg-brass-tint'
                }`}
              >
                {rowActive && isPlaying ? (
                  <Pause aria-hidden className='size-5' />
                ) : (
                  <Play aria-hidden className='size-5' />
                )}
              </button>

              <div className='col-span-2 grid grid-cols-5 gap-1.5 sm:order-2 sm:col-span-1'>
                {toneNumbers.map((tone) => {
                  const cellActive =
                    active?.vowel === vowel.id && active.tone === tone;
                  const cellPlaying = cellActive && isPlaying;
                  return (
                    <button
                      key={tone}
                      type='button'
                      onClick={() => toggleCell(vowel.id, tone)}
                      aria-pressed={cellActive}
                      aria-label={t('Matrix.Cell', {
                        vowel: vowel.display,
                        tone: t(`Tone${tone}.Name`),
                      })}
                      className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-md border transition-colors ${
                        cellPlaying
                          ? 'border-brass bg-brass text-white'
                          : cellActive
                            ? 'border-brass bg-brass-tint text-brass-deep'
                            : 'border-line bg-paper text-ink hover:bg-brass-tint'
                      }`}
                    >
                      <span className='text-lg font-medium leading-none'>
                        {tone}
                      </span>
                      <ToneContour tone={tone} className='h-2.5 w-6' />
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>

      <p role='status' className='min-h-6 text-lg text-ink-2'>
        {status}
      </p>
    </div>
  );
}
