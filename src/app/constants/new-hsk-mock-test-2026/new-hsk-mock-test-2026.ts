export type TestFile = {
  filename: string;
  url: string;
};

export type NumberedMockTest = {
  number: number;
  answers: TestFile;
  listeningScript: TestFile;
  audio?: TestFile;
};

export type SampleTest = {
  paper: TestFile;
  answers: TestFile;
  audio: TestFile;
};

export type SpeakingTest = {
  paper?: TestFile;
  audio: TestFile;
  inSamplePaper?: boolean;
};

export type HskMockTestLevel = {
  id: string;
  name: string;
  mockTest?: {
    paper: TestFile;
    tests: NumberedMockTest[];
  };
  sampleTest: SampleTest;
  speaking?: SpeakingTest;
};

const CDN_ROOT = 'https://cdn.baulchino.com/hsk-mock-tests-2026';

// All levels share one canonical layout: lowercase folder per level, and
// hsk-<level>-<test-set>-<part>.<ext> filenames.
function file(level: string, suffix: string): TestFile {
  const filename = `hsk-${level}-${suffix}`;
  return {
    filename,
    url: `${CDN_ROOT}/hsk-${level}-mock-tests/${filename}`,
  };
}

function mockTest(level: string, number: number, hasAudio: boolean): NumberedMockTest {
  return {
    number,
    answers: file(level, `mock-test-${number}-answers.pdf`),
    listeningScript: file(level, `mock-test-${number}-listening-script.pdf`),
    ...(hasAudio
      ? { audio: file(level, `mock-test-${number}-audio.mp3`) }
      : {}),
  };
}

function sampleTest(level: string): SampleTest {
  return {
    paper: file(level, 'sample-test-paper.pdf'),
    answers: file(level, 'sample-test-answers.pdf'),
    audio: file(level, 'sample-test-audio.mp3'),
  };
}

function speakingTest(level: string): SpeakingTest {
  return {
    paper: file(level, 'speaking-test-paper.pdf'),
    audio: file(level, 'speaking-test-audio.mp3'),
  };
}

// The combined mock-test papers for HSK 1-4 contain both numbered tests.
// HSK 1 test 1 audio and HSK 3 test 2 audio do not exist yet, so they are
// intentionally omitted here and the page shows a note for them.
export const NewHskMockTestLevels: HskMockTestLevel[] = [
  {
    id: 'hsk-1',
    name: 'HSK 1',
    mockTest: {
      paper: file('1', 'mock-test-paper.pdf'),
      tests: [mockTest('1', 1, false), mockTest('1', 2, true)],
    },
    sampleTest: sampleTest('1'),
  },
  {
    id: 'hsk-2',
    name: 'HSK 2',
    mockTest: {
      paper: file('2', 'mock-test-paper.pdf'),
      tests: [mockTest('2', 1, true), mockTest('2', 2, true)],
    },
    sampleTest: sampleTest('2'),
  },
  {
    id: 'hsk-3',
    name: 'HSK 3',
    mockTest: {
      paper: file('3', 'mock-test-paper.pdf'),
      tests: [mockTest('3', 1, true), mockTest('3', 2, false)],
    },
    sampleTest: sampleTest('3'),
    speaking: speakingTest('3'),
  },
  {
    id: 'hsk-4',
    name: 'HSK 4',
    mockTest: {
      paper: file('4', 'mock-test-paper.pdf'),
      tests: [mockTest('4', 1, true), mockTest('4', 2, true)],
    },
    sampleTest: sampleTest('4'),
    speaking: speakingTest('4'),
  },
  {
    id: 'hsk-5',
    name: 'HSK 5',
    sampleTest: sampleTest('5'),
    speaking: speakingTest('5'),
  },
  {
    id: 'hsk-6',
    name: 'HSK 6',
    sampleTest: sampleTest('6'),
    speaking: speakingTest('6'),
  },
  {
    id: 'hsk-7-9',
    name: 'HSK 7–9',
    sampleTest: sampleTest('7-9'),
    speaking: {
      audio: file('7-9', 'speaking-test-audio.mp3'),
      inSamplePaper: true,
    },
  },
];
