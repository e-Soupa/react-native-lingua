export type LanguageCode =
  | 'es'
  | 'fr'
  | 'de'
  | 'ja'
  | 'zh'
  | 'ko'
  | 'it'
  | 'pt'
  | 'ru'
  | 'ar'
  | 'hi'
  | 'tr'
  | string;

export interface Language {
  id: string;
  name: string;
  nativeName: string;
  code: LanguageCode;
  flag: string;
  description: string;
  totalUnits: number;
  totalLessons: number;
  color: string;
  learnersCount?: string;
  isPopular?: boolean;
}


export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  phonetic?: string;
  audioUrl?: string;
  partOfSpeech?: 'noun' | 'verb' | 'adjective' | 'phrase' | 'greeting' | 'other';
  exampleSentence?: {
    original: string;
    translation: string;
  };
}

export interface PhraseItem {
  id: string;
  original: string;
  translation: string;
  phonetic?: string;
  context?: string;
}

export type ActivityType =
  | 'multiple-choice'
  | 'translate'
  | 'matching'
  | 'speak'
  | 'listen'
  | 'ai-chat-tutor'
  | 'ai-video-teacher';

export interface BaseActivity {
  id: string;
  type: ActivityType;
  question: string;
  instruction?: string;
  xp: number;
}

export interface MultipleChoiceActivity extends BaseActivity {
  type: 'multiple-choice';
  options: string[];
  correctAnswer: string;
  audioUrl?: string;
}

export interface TranslateActivity extends BaseActivity {
  type: 'translate';
  sentence: string;
  correctAnswer: string;
  acceptableAnswers?: string[];
  wordBank?: string[];
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingActivity extends BaseActivity {
  type: 'matching';
  pairs: MatchingPair[];
}

export interface SpeakActivity extends BaseActivity {
  type: 'speak';
  targetText: string;
  phonetic?: string;
  audioUrl?: string;
}

export interface ListenActivity extends BaseActivity {
  type: 'listen';
  audioUrl?: string;
  transcript: string;
  options: string[];
  correctAnswer: string;
}

export interface AIChatTutorActivity extends BaseActivity {
  type: 'ai-chat-tutor';
  scenario: string;
  systemPrompt: string;
  initialMessage: string;
  suggestedReplies?: string[];
}

export interface AITeacherPersona {
  name: string;
  title: string;
  avatarUrl?: string;
  accent?: string;
}

export interface AIVideoTeacherActivity extends BaseActivity {
  type: 'ai-video-teacher';
  avatarId?: string;
  systemPrompt: string;
  teacherPersona: AITeacherPersona;
  lessonTopic: string;
  targetKeyPhrases: string[];
}

export type Activity =
  | MultipleChoiceActivity
  | TranslateActivity
  | MatchingActivity
  | SpeakActivity
  | ListenActivity
  | AIChatTutorActivity
  | AIVideoTeacherActivity;

export interface AITeacherPrompt {
  id: string;
  languageId: string;
  lessonId?: string;
  title: string;
  description: string;
  personaName: string;
  personaAvatarUrl?: string;
  systemPrompt: string;
  lessonGoals: string[];
  suggestedTopics: string[];
}

export type LessonType = 'standard' | 'vocab-review' | 'ai-chat' | 'ai-video';

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  description: string;
  order: number;
  type: LessonType;
  xpAwarded: number;
  estimatedMinutes: number;
  goals: string[];
  vocabulary: VocabularyItem[];
  phrases: PhraseItem[];
  activities: Activity[];
  aiTeacherPrompt?: AITeacherPrompt;
}

export interface Unit {
  id: string;
  languageId: string;
  unitNumber: number;
  title: string;
  description: string;
  icon?: string;
  color: string;
  lessons: Lesson[];
}
