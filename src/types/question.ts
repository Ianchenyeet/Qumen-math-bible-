export type Theme = 'dark' | 'light';

export type QuestionType = '填充' | '單選' | '多選' | '計算';

export type InteractiveMode = 'single' | 'multi' | 'fill' | 'proof';

export interface OptionItem {
  label: string;
  content: string;
}

export interface QuestionSection {
  stem: string;
  options?: OptionItem[];
  answer: string;
  explanation: string;
  interactiveMode: InteractiveMode;
  correctOptions?: string[];
  fillTemplate?: string;
  fillBlanks?: string[];
}

export interface VariantSection extends QuestionSection {
  key: 'A' | 'B';
  title: string;
}

export interface Question {
  id: string;
  sourceNumber: string | number;
  volume: number;
  chapter: string;
  questionType: QuestionType | string;
  category: string;
  topics: string[];
  keywords: string[];
  difficulty: number;
  needsReview: boolean;
  teacherTip: string;
  hasSvg: boolean;
  original: QuestionSection;
  variants: VariantSection[];
}

export interface IndexItem {
  id: string;
  sourceNumber: string | number;
  volume: number;
  chapter: string;
  questionType: QuestionType | string;
  category: string;
  topics: string[];
  keywords: string[];
  difficulty: number;
  needsReview?: boolean;
  hasSvg?: boolean;
  variantTitles: string[];
  preview: string;
}

export interface IndexData {
  generatedAt: string;
  stats: {
    originalCount: number;
    variantCount: number;
    totalCount: number;
    svgCount: number;
    noteCount?: number;
    noteSvgCount?: number;
    errorCount: number;
  };
  volumes: number[];
  chapters: string[];
  chaptersByVolume: Record<string, string[]>;
  questionTypes: string[];
  noteChapters?: string[];
  isPartial?: boolean;
  items: IndexItem[];
}

export interface NoteItem {
  id: string;
  noteNumber: number;
  title: string;
  chapter: string;
  keywords: string[];
  hasDiagram: boolean;
  svgCount: number;
  content: string;
  searchText: string;
}

export interface NotesData {
  generatedAt: string;
  stats: {
    noteCount: number;
    svgCount: number;
    chapterCount: number;
  };
  chapters: string[];
  notes: NoteItem[];
}

export interface NoteStatus {
  read?: boolean;
  bookmarked?: boolean;
  updatedAt?: number;
}

export type NotesProgressMap = Record<string, NoteStatus>;

export type ExamItemVersion = 'original' | 'A' | 'B';

export interface ExamItemRecord {
  key: string;
  questionId: string;
  volume: number;
  chapter: string;
  version: ExamItemVersion;
  userChoice?: string[];
  userBlanks?: string[];
  userText?: string;
  grade?: 'correct' | 'wrong' | 'ungraded';
  scoreRatio?: number;
  corrected?: boolean;
}

export interface ExamRecord {
  id: string;
  title: string;
  createdAt: number;
  submittedAt?: number;
  status: 'in_progress' | 'graded';
  includeVariants: boolean;
  durationMinutes?: number;
  elapsedSeconds?: number;
  volumes: number[];
  chapters: string[];
  items: ExamItemRecord[];
}

export interface VolumeData {
  volume: number;
  questions: Question[];
}

export interface QuestionStatus {
  mastered?: boolean;
  wrong?: boolean;
  bookmarked?: boolean;
  updatedAt?: number;
}

export type UserProgressMap = Record<string, QuestionStatus>;

export type StatusFilter = 'all' | 'unseen' | 'mastered' | 'wrong' | 'bookmarked';
