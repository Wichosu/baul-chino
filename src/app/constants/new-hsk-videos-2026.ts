const BASE_URL =
  'https://cdn.baulchino.com/hsk-2026-xiaoyu-bonus-content';

type BonusVideo = {
  lesson: number;
  url: string;
};

export type BonusVideoLevel = {
  id: string;
  name: string;
  videos: BonusVideo[];
};

const levelVideos = (folder: string, lessons: number[]): BonusVideo[] =>
  lessons.map((lesson) => ({
    lesson,
    url: `${BASE_URL}/${folder}/lesson-${lesson}.mp4`,
  }));

export const bonusVideoLevels: BonusVideoLevel[] = [
  {
    id: 'hsk-1',
    name: 'HSK 1',
    videos: levelVideos('hsk-1', [1, 2, 4, 5, 7, 10, 13]),
  },
  {
    id: 'hsk-2',
    name: 'HSK 2',
    videos: levelVideos('hsk-2', [1, 2, 3, 5, 6, 8, 9, 11, 15]),
  },
  {
    id: 'hsk-3',
    name: 'HSK 3',
    videos: levelVideos('hsk-3', [2, 3, 5, 6, 7, 8, 10, 12, 15, 16]),
  },
  {
    id: 'hsk-4a',
    name: 'HSK 4A',
    videos: levelVideos('hsk-4a', [4, 5, 6, 7, 8, 9, 10]),
  },
  {
    id: 'hsk-4b',
    name: 'HSK 4B',
    videos: levelVideos('hsk-4b', [12, 15, 16, 17, 18, 19, 20]),
  },
];
