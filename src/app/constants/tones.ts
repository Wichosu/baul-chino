// Tone-practice content: six simple finals across the five Mandarin tones.
// Filenames use `v` for ü (a1.mp3 .. v5.mp3) because not every filesystem or
// URL tool handles the diaeresis cleanly.
export const toneVowels = [
  { id: 'a', display: 'a' },
  { id: 'o', display: 'o' },
  { id: 'e', display: 'e' },
  { id: 'i', display: 'i' },
  { id: 'u', display: 'u' },
  { id: 'v', display: 'ü' },
] as const;

export type ToneVowel = (typeof toneVowels)[number];
export type ToneVowelId = ToneVowel['id'];

export const toneNumbers = [1, 2, 3, 4, 5] as const;
export type ToneNumber = (typeof toneNumbers)[number];

export type ToneVoice = {
  id: 'tts' | 'owner';
  // folder that holds <vowel><tone>.mp3
  basePath: string;
  available: boolean;
};

// The TTS set ships today. Owner recordings go in public/tones/owner under the
// same filenames; when they exist, set `available: true` and the selector in
// the page enables itself with no other change.
export const toneVoices: ToneVoice[] = [
  { id: 'tts', basePath: '/tones', available: true },
  { id: 'owner', basePath: '/tones/owner', available: false },
];

export function toneClipUrl(
  voice: ToneVoice,
  vowel: ToneVowelId,
  tone: ToneNumber
): string {
  return `${voice.basePath}/${vowel}${tone}.mp3`;
}

export function toneVowelDisplay(vowel: ToneVowelId): string {
  return toneVowels.find((entry) => entry.id === vowel)?.display ?? vowel;
}
