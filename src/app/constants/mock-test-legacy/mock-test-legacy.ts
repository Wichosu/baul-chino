import type { Database, Json } from '@/src/app/types/database';

// HSK 2.0 mock-test content, kept in the repo as static data. Question rows
// keep the same fields (and order) the test components already expect.

type ListeningTrueFalseRow = Database['mock_test']['Tables']['listening_true_false']['Row'];
type ListeningMatchImageAudioRow = Database['mock_test']['Tables']['listening_match_image_audio']['Row'];
type ListeningSelectPhraseRow = Database['mock_test']['Tables']['listening_select_phrase']['Row'];
type ReadingTrueFalseRow = Database['mock_test']['Tables']['reading_true_false']['Row'];

// `image` is a foreign key in the database and an embedded object here,
// which is exactly what the queries used to return.
type ListeningSingleImageRow = Omit<
  Database['mock_test']['Tables']['listening_match_image_audio_single_image']['Row'],
  'image'
> & {
  image: { image: string | null; imageFallback: string | null } | null;
};

type ReadingMatchImageRow = Omit<
  Database['mock_test']['Tables']['reading_match_image']['Row'],
  'image'
> & {
  image: {
    image: string | null;
    imageFallback: string | null;
    alt: Json | null;
  } | null;
};

export type MockTestData = {
  listeningTrueFalse: ListeningTrueFalseRow[];
  listeningMatchImageAudio: ListeningMatchImageAudioRow[];
  listeningMatchImageAudioSingleImage: ListeningSingleImageRow[];
  listeningSelectPhrase: ListeningSelectPhraseRow[];
  readingTrueFalse: ReadingTrueFalseRow[];
  readingMatchImage: ReadingMatchImageRow[];
};

export type MockTestSummary = {
  id: string;
  name: string;
  hsk_level: { level: string } | null;
};

export const hskLevels = [
  { id: 1, level: "HSK 1" },
  { id: 2, level: "HSK 2" },
  { id: 3, level: "HSK 3" },
  { id: 4, level: "HSK 4" },
  { id: 5, level: "HSK 5" },
  { id: 6, level: "HSK 6" },
] as const;

export const mockTests: MockTestSummary[] = [
  {
    id: "e9198981-36e9-4269-b029-f639e0318b29",
    name: "H11329",
    hsk_level: { level: "HSK 1" },
  },
];

export const mockTestData: Record<string, MockTestData> = {
  [mockTests[0].id]: {
    listeningTrueFalse: [
      {
        id: 2,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 1,
        questionNumber: "2",
        answer: false,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-02.avif",
        alt: null,
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-02.mp3",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-02.png",
      },
      {
        id: 3,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 1,
        questionNumber: "3",
        answer: false,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-03.avif",
        alt: null,
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-03.mp3",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-03.png",
      },
      {
        id: 5,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 1,
        questionNumber: "5",
        answer: true,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-05.avif",
        alt: null,
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-05.mp3",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-05.png",
      },
      {
        id: 4,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 1,
        questionNumber: "4",
        answer: false,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-04.avif",
        alt: null,
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-04.mp3",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-04.png",
      },
      {
        id: 1,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 1,
        questionNumber: "1",
        answer: true,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-01.avif",
        alt: "There is no image yet",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-01.mp3",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-01.png",
      },
    ],
    listeningMatchImageAudio: [
      {
        id: 2,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 2,
        questionNumber: "7",
        answer: "B",
        img: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-07.avif",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-07.png",
        alt: null,
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-07.mp3",
      },
      {
        id: 3,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 2,
        questionNumber: "8",
        answer: "C",
        img: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-08.avif",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-08.png",
        alt: null,
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-08.mp3",
      },
      {
        id: 4,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 2,
        questionNumber: "9",
        answer: "A",
        img: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-09.avif",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-09.png",
        alt: null,
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-09.mp3",
      },
      {
        id: 5,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 2,
        questionNumber: "10",
        answer: "B",
        img: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-10.avif",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-10.png",
        alt: null,
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-10.mp3",
      },
      {
        id: 1,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 2,
        questionNumber: "6",
        answer: "C",
        img: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-06.avif",
        imgFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-06.png",
        alt: null,
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-06.mp3",
      },
    ],
    listeningMatchImageAudioSingleImage: [
      {
        id: 5,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 3,
        questionNumber: "12",
        answer: "E",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-12.mp3",
        image: { image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.png" },
      },
      {
        id: 6,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 3,
        questionNumber: "13",
        answer: "F",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-13.mp3",
        image: { image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.png" },
      },
      {
        id: 7,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 3,
        questionNumber: "14",
        answer: "A",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-14.mp3",
        image: { image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.png" },
      },
      {
        id: 9,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 3,
        questionNumber: "15",
        answer: "D",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-15.mp3",
        image: { image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.png" },
      },
      {
        id: 4,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 3,
        questionNumber: "11",
        answer: "B",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-11.mp3",
        image: { image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-11.png" },
      },
    ],
    listeningSelectPhrase: [
      {
        id: 3,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 4,
        questionNumber: "18",
        answer: "B",
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-18.avif",
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-18.png",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-18.mp3",
      },
      {
        id: 4,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 4,
        questionNumber: "19",
        answer: "C",
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-19.avif",
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-19.png",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-19.mp3",
      },
      {
        id: 5,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 4,
        questionNumber: "20",
        answer: "A",
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-20.avif",
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-20.png",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-20.mp3",
      },
      {
        id: 1,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 4,
        questionNumber: "16",
        answer: "A",
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-16.avif",
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-16.png",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-16.mp3",
      },
      {
        id: 2,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 1,
        questionType: 4,
        questionNumber: "17",
        answer: "C",
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-17.avif",
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-17.png",
        audio: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/audios/H11329-audio-17.mp3",
      },
    ],
    readingTrueFalse: [
      {
        id: 1,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 5,
        questionNumber: "21",
        answer: false,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-21.avif",
        alt: null,
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-21.png",
      },
      {
        id: 5,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 5,
        questionNumber: "25",
        answer: false,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-25.avif",
        alt: null,
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-25.png",
      },
      {
        id: 2,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 5,
        questionNumber: "22",
        answer: true,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-22.avif",
        alt: null,
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-22.png",
      },
      {
        id: 3,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 5,
        questionNumber: "23",
        answer: true,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-23.avif",
        alt: null,
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-23.png",
      },
      {
        id: 4,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 5,
        questionNumber: "24",
        answer: true,
        image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-24.avif",
        alt: null,
        imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-24.png",
      },
    ],
    readingMatchImage: [
      {
        id: 4,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 6,
        questionNumber: "29",
        answer: "A",
        image: { alt: null, image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.png" },
        sentenceHanzi: "没关系，我这里有钱。",
        sentencePinyin: "Méiguānxi, wǒ zhèli yǒu qián.",
      },
      {
        id: 1,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 6,
        questionNumber: "26",
        answer: "D",
        image: { alt: null, image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.png" },
        sentenceHanzi: "妈妈，这个字我会写了。",
        sentencePinyin: "Māma, zhège zì wǒ huì xiě le.",
      },
      {
        id: 2,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 6,
        questionNumber: "27",
        answer: "B",
        image: { alt: null, image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.png" },
        sentenceHanzi: "喂，你好，是李先生吗？",
        sentencePinyin: "Wéi, nǐ hǎo, shì Lǐ xiānsheng ma?",
      },
      {
        id: 3,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 6,
        questionNumber: "28",
        answer: "F",
        image: { alt: null, image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.png" },
        sentenceHanzi: "这个衣服怎么样？",
        sentencePinyin: "Zhège yīfu zěnmeyàng?",
      },
      {
        id: 5,
        mockTest: "e9198981-36e9-4269-b029-f639e0318b29",
        sectionType: 2,
        questionType: 6,
        questionNumber: "30",
        answer: "C",
        image: { alt: null, image: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.avif", imageFallback: "https://cdn.baulchino.com/hsk-mock-tests/hsk1/H11329/images/H11329-image-26-30.png" },
        sentenceHanzi: "下雨了，天气有点儿冷。",
        sentencePinyin: "Xiàyǔ le, tiānqì yǒu diǎnr lěng.",
      },
    ],
  },
};
