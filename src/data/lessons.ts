import { Lesson } from '../types/learning';

export const SPANISH_LESSONS: Lesson[] = [
  // --- SPANISH UNIT 1: Basics & Greetings ---
  {
    id: 'es-u1-l1',
    unitId: 'es-u1',
    title: 'Essential Greetings',
    description: 'Learn basic hello, goodbye, and polite phrases in Spanish.',
    order: 1,
    type: 'standard',
    xpAwarded: 15,
    estimatedMinutes: 3,
    goals: [
      'Say hello and goodbye in Spanish',
      'Express polite greetings',
      'Recognize common words like Hola, Gracias, and Por favor',
    ],
    vocabulary: [
      {
        id: 'es-v1',
        word: 'Hola',
        translation: 'Hello',
        phonetic: 'oh-lah',
        partOfSpeech: 'greeting',
        exampleSentence: {
          original: '¡Hola! ¿Cómo estás?',
          translation: 'Hello! How are you?',
        },
      },
      {
        id: 'es-v2',
        word: 'Gracias',
        translation: 'Thank you',
        phonetic: 'grah-see-ahs',
        partOfSpeech: 'phrase',
        exampleSentence: {
          original: 'Muchas gracias por la ayuda.',
          translation: 'Thank you very much for the help.',
        },
      },
      {
        id: 'es-v3',
        word: 'Por favor',
        translation: 'Please',
        phonetic: 'por fah-vor',
        partOfSpeech: 'phrase',
        exampleSentence: {
          original: 'Un café, por favor.',
          translation: 'A coffee, please.',
        },
      },
      {
        id: 'es-v4',
        word: 'Adiós',
        translation: 'Goodbye',
        phonetic: 'ah-dee-ohs',
        partOfSpeech: 'greeting',
        exampleSentence: {
          original: '¡Adiós, hasta mañana!',
          translation: 'Goodbye, see you tomorrow!',
        },
      },
    ],
    phrases: [
      {
        id: 'es-p1',
        original: 'Buenos días',
        translation: 'Good morning',
        phonetic: 'bway-nos dee-ahs',
        context: 'Morning greeting',
      },
      {
        id: 'es-p2',
        original: 'Mucho gusto',
        translation: 'Nice to meet you',
        phonetic: 'moo-choh goos-toh',
        context: 'Introductions',
      },
    ],
    activities: [
      {
        id: 'es-u1-l1-a1',
        type: 'multiple-choice',
        question: 'What does "Hola" mean?',
        instruction: 'Select the correct translation',
        xp: 3,
        options: ['Goodbye', 'Hello', 'Thank you', 'Please'],
        correctAnswer: 'Hello',
      },
      {
        id: 'es-u1-l1-a2',
        type: 'translate',
        question: 'Translate "Thank you very much"',
        instruction: 'Type the Spanish translation',
        xp: 3,
        sentence: 'Thank you',
        correctAnswer: 'Gracias',
        acceptableAnswers: ['gracias', 'Muchas gracias'],
        wordBank: ['Gracias', 'Por favor', 'Hola', 'Adiós', 'Muchas'],
      },
      {
        id: 'es-u1-l1-a3',
        type: 'matching',
        question: 'Match the words with their English translations',
        instruction: 'Tap matching pairs',
        xp: 4,
        pairs: [
          { id: 'm1', left: 'Hola', right: 'Hello' },
          { id: 'm2', left: 'Gracias', right: 'Thank you' },
          { id: 'm3', left: 'Por favor', right: 'Please' },
          { id: 'm4', left: 'Adiós', right: 'Goodbye' },
        ],
      },
      {
        id: 'es-u1-l1-a4',
        type: 'speak',
        question: 'Say "Buenos días" out loud',
        instruction: 'Tap microphone and speak clearly',
        xp: 5,
        targetText: 'Buenos días',
        phonetic: 'bway-nos dee-ahs',
      },
    ],
  },
  {
    id: 'es-u1-l2',
    unitId: 'es-u1',
    title: 'Meeting a Friend',
    description: 'Practice an interactive AI chat dialogue introducing yourself.',
    order: 2,
    type: 'ai-chat',
    xpAwarded: 20,
    estimatedMinutes: 5,
    goals: [
      'Introduce your name in Spanish',
      'Ask someone how they are doing',
      'Respond to basic introductory questions',
    ],
    vocabulary: [
      {
        id: 'es-v5',
        word: 'Me llamo',
        translation: 'My name is',
        phonetic: 'meh yah-moh',
        partOfSpeech: 'phrase',
      },
      {
        id: 'es-v6',
        word: '¿Cómo estás?',
        translation: 'How are you?',
        phonetic: 'koh-moh ehs-tahs',
        partOfSpeech: 'phrase',
      },
    ],
    phrases: [
      {
        id: 'es-p3',
        original: 'Me llamo Alex.',
        translation: 'My name is Alex.',
        phonetic: 'meh yah-moh Alex',
      },
    ],
    activities: [
      {
        id: 'es-u1-l2-a1',
        type: 'ai-chat-tutor',
        question: 'Chat with Mateo at a local plaza in Madrid',
        instruction: 'Have a short 3-turn friendly conversation',
        xp: 20,
        scenario: 'Plaza Mayor in Madrid - Greeting a new local friend',
        systemPrompt:
          'You are Mateo, a friendly 24-year-old local resident of Madrid, Spain. You are helping a beginner student practice basic Spanish greetings and introductions. Speak simply, warmly, and use short Spanish sentences with English translations in parentheses when helpful.',
        initialMessage: '¡Hola! Me llamo Mateo. ¿Cómo estás hoy?',
        suggestedReplies: [
          '¡Hola! Me llamo Alex. Estoy muy bien, ¿y tú?',
          'Mucho gusto, Mateo. Me llamo Alex.',
          '¡Buenos días! Estoy bien, gracias.',
        ],
      },
    ],
  },
  {
    id: 'es-u1-l3',
    unitId: 'es-u1',
    title: 'AI Teacher Video Session: Sofia',
    description: 'Live interactive video lesson with AI Teacher Sofia using Vision Agent.',
    order: 3,
    type: 'ai-video',
    xpAwarded: 30,
    estimatedMinutes: 7,
    goals: [
      'Practice real-time speech and active listening with AI Teacher Sofia',
      'Master key phrases: "¿Cómo te llamas?", "Mucho gusto", "Hasta luego"',
      'Gain real-time feedback on pronunciation and conversational flow',
    ],
    vocabulary: [
      {
        id: 'es-v7',
        word: '¿Cómo te llamas?',
        translation: 'What is your name?',
        phonetic: 'koh-moh teh yah-mahs',
      },
      {
        id: 'es-v8',
        word: 'Hasta luego',
        translation: 'See you later',
        phonetic: 'ahs-tah lway-goh',
      },
    ],
    phrases: [
      {
        id: 'es-p4',
        original: 'Encantado de conocerte.',
        translation: 'Delighted to meet you.',
        phonetic: 'en-kahn-tah-doh deh koh-noh-sehr-teh',
      },
    ],
    activities: [
      {
        id: 'es-u1-l3-a1',
        type: 'ai-video-teacher',
        question: 'Live Video Practice with AI Teacher Sofia',
        instruction: 'Connect to live video stream and practice speaking',
        xp: 30,
        avatarId: 'sofia-es-teacher',
        teacherPersona: {
          name: 'Sofia',
          title: 'Senior Spanish Language Coach',
          accent: 'Castilian / Madrid Accent',
          avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
        },
        lessonTopic: 'Self Introductions and Friendly Warmup',
        targetKeyPhrases: [
          '¡Hola! Me llamo...',
          '¿Cómo te llamas?',
          'Encantado/a de conocerte',
          '¿De dónde eres?',
          '¡Hasta luego!',
        ],
        systemPrompt:
          'You are Sofia, an encouraging and expert AI Spanish Teacher operating via real-time audio and video stream. Your goal is to guide the student through a warm 5-minute introductory conversation in Spanish. Congratulate them on good pronunciation, gently correct mistakes, and ask simple follow-up questions.',
      },
    ],
    aiTeacherPrompt: {
      id: 'prompt-sofia-es-u1',
      languageId: 'spanish',
      lessonId: 'es-u1-l3',
      title: 'Sofia - Basic Introductions & Warmup',
      description: 'Vision Agent AI prompt for real-time video session with Sofia.',
      personaName: 'Sofia',
      systemPrompt:
        'You are Sofia, a warm, energetic native Spanish teacher from Madrid. Teach beginner conversational Spanish using clear articulation, patient pacing, and supportive visual cues.',
      lessonGoals: [
        'Ensure user introduces themselves comfortably',
        'Practice responding to "¿Cómo te llamas?" and "¿De dónde eres?"',
        'Build user confidence speaking Spanish out loud',
      ],
      suggestedTopics: [
        'Names and greetings',
        'Where you are from',
        'Why you are learning Spanish',
      ],
    },
  },

  // --- SPANISH UNIT 2: Cafe & Food ---
  {
    id: 'es-u2-l1',
    unitId: 'es-u2',
    title: 'Ordering Coffee & Food',
    description: 'Learn vocabulary for ordering drinks and food at a cafe.',
    order: 1,
    type: 'standard',
    xpAwarded: 15,
    estimatedMinutes: 4,
    goals: [
      'Order coffee, water, and snacks in Spanish',
      'Understand cafe prices and bill questions',
    ],
    vocabulary: [
      {
        id: 'es-v9',
        word: 'Un café',
        translation: 'A coffee',
        phonetic: 'oon kah-feh',
        partOfSpeech: 'noun',
      },
      {
        id: 'es-v10',
        word: 'Agua',
        translation: 'Water',
        phonetic: 'ah-gwah',
        partOfSpeech: 'noun',
      },
      {
        id: 'es-v11',
        word: 'La cuenta',
        translation: 'The check / bill',
        phonetic: 'lah kwen-tah',
        partOfSpeech: 'noun',
      },
    ],
    phrases: [
      {
        id: 'es-p5',
        original: 'Un café con leche, por favor.',
        translation: 'A coffee with milk, please.',
        phonetic: 'oon kah-feh kohn leh-cheh, por fah-vor',
      },
      {
        id: 'es-p6',
        original: '¿Cuánto cuesta?',
        translation: 'How much does it cost?',
        phonetic: 'kwan-toh kwes-tah',
      },
    ],
    activities: [
      {
        id: 'es-u2-l1-a1',
        type: 'multiple-choice',
        question: 'How do you ask for "the check" in Spanish?',
        instruction: 'Select the correct phrase',
        xp: 5,
        options: ['La cuenta', 'El café', 'Por favor', 'Buenos días'],
        correctAnswer: 'La cuenta',
      },
      {
        id: 'es-u2-l1-a2',
        type: 'translate',
        question: 'Translate "A coffee with milk, please"',
        instruction: 'Arrange or type the Spanish sentence',
        xp: 10,
        sentence: 'A coffee with milk, please',
        correctAnswer: 'Un café con leche, por favor',
        acceptableAnswers: ['Un café con leche por favor'],
        wordBank: ['Un', 'café', 'con', 'leche', 'por', 'favor', 'agua', 'gracias'],
      },
    ],
  },

  // --- FRENCH LESSONS ---
  {
    id: 'fr-u1-l1',
    unitId: 'fr-u1',
    title: 'French Greetings',
    description: 'Learn Bonjour, Merci, and Au revoir in French.',
    order: 1,
    type: 'standard',
    xpAwarded: 15,
    estimatedMinutes: 3,
    goals: ['Greet people in French', 'Express thanks and polite phrases'],
    vocabulary: [
      {
        id: 'fr-v1',
        word: 'Bonjour',
        translation: 'Hello / Good morning',
        phonetic: 'bohn-zhoor',
        partOfSpeech: 'greeting',
      },
      {
        id: 'fr-v2',
        word: 'Merci',
        translation: 'Thank you',
        phonetic: 'mair-see',
        partOfSpeech: 'phrase',
      },
      {
        id: 'fr-v3',
        word: 'S’il vous plaît',
        translation: 'Please',
        phonetic: 'seel voo pleh',
        partOfSpeech: 'phrase',
      },
    ],
    phrases: [
      {
        id: 'fr-p1',
        original: 'Comment allez-vous ?',
        translation: 'How are you?',
        phonetic: 'koh-mahn tah-lay voo',
      },
    ],
    activities: [
      {
        id: 'fr-u1-l1-a1',
        type: 'multiple-choice',
        question: 'What is "Thank you" in French?',
        instruction: 'Select the correct option',
        xp: 5,
        options: ['Merci', 'Bonjour', 'Au revoir', 'Pardon'],
        correctAnswer: 'Merci',
      },
      {
        id: 'fr-u1-l1-a2',
        type: 'matching',
        question: 'Match French words with English meanings',
        instruction: 'Tap matching pairs',
        xp: 10,
        pairs: [
          { id: 'fm1', left: 'Bonjour', right: 'Hello' },
          { id: 'fm2', left: 'Merci', right: 'Thank you' },
          { id: 'fm3', left: 'Au revoir', right: 'Goodbye' },
        ],
      },
    ],
  },
  {
    id: 'fr-u1-l2',
    unitId: 'fr-u1',
    title: 'AI Teacher Video Session: Pierre',
    description: 'Interactive Vision Agent session with native French instructor Pierre.',
    order: 2,
    type: 'ai-video',
    xpAwarded: 30,
    estimatedMinutes: 7,
    goals: [
      'Practice Parisian accent and basic conversation',
      'Master key French polite responses',
    ],
    vocabulary: [
      {
        id: 'fr-v4',
        word: 'Je m’appelle',
        translation: 'My name is',
        phonetic: 'zhuh mah-pell',
      },
      {
        id: 'fr-v5',
        word: 'Enchanté',
        translation: 'Nice to meet you',
        phonetic: 'ahn-shahn-tay',
      },
    ],
    phrases: [
      {
        id: 'fr-p2',
        original: 'Je m’appelle Pierre, et vous ?',
        translation: 'My name is Pierre, and you?',
        phonetic: 'zhuh mah-pell Pierre, ay voo',
      },
    ],
    activities: [
      {
        id: 'fr-u1-l2-a1',
        type: 'ai-video-teacher',
        question: 'Live French Practice with Pierre',
        instruction: 'Connect and introduce yourself in French',
        xp: 30,
        avatarId: 'pierre-fr-teacher',
        teacherPersona: {
          name: 'Pierre',
          title: 'Native French Tutor',
          accent: 'Parisian French',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
        },
        lessonTopic: 'First Meeting & Paris Cafe Chat',
        targetKeyPhrases: ['Bonjour !', 'Je m’appelle...', 'Enchanté(e)', 'Merci beaucoup'],
        systemPrompt:
          'You are Pierre, a charming French language instructor from Paris. Encourage the student to practice basic French greetings and introductions.',
      },
    ],
  },

  // --- GERMAN LESSONS ---
  {
    id: 'de-u1-l1',
    unitId: 'de-u1',
    title: 'Hallo & Basic German',
    description: 'Learn simple German greetings and introduce yourself.',
    order: 1,
    type: 'standard',
    xpAwarded: 15,
    estimatedMinutes: 3,
    goals: ['Learn basic German words', 'Say hello and ask how someone is doing'],
    vocabulary: [
      {
        id: 'de-v1',
        word: 'Hallo',
        translation: 'Hello',
        phonetic: 'hah-loh',
        partOfSpeech: 'greeting',
      },
      {
        id: 'de-v2',
        word: 'Danke',
        translation: 'Thank you',
        phonetic: 'dahn-keh',
        partOfSpeech: 'phrase',
      },
      {
        id: 'de-v3',
        word: 'Tschüss',
        translation: 'Bye',
        phonetic: 'tshooss',
        partOfSpeech: 'greeting',
      },
    ],
    phrases: [
      {
        id: 'de-p1',
        original: 'Wie geht es dir?',
        translation: 'How are you?',
        phonetic: 'vee gayt es deer',
      },
    ],
    activities: [
      {
        id: 'de-u1-l1-a1',
        type: 'multiple-choice',
        question: 'What is "Thank you" in German?',
        instruction: 'Select the correct word',
        xp: 5,
        options: ['Danke', 'Hallo', 'Tschüss', 'Bitte'],
        correctAnswer: 'Danke',
      },
    ],
  },

  // --- JAPANESE LESSONS ---
  {
    id: 'ja-u1-l1',
    unitId: 'ja-u1',
    title: 'Konnichiwa & Japanese Basics',
    description: 'Master Japanese greetings and essential phrases.',
    order: 1,
    type: 'standard',
    xpAwarded: 15,
    estimatedMinutes: 4,
    goals: ['Master Konnichiwa, Arigatou, and Sayounara', 'Recognize basic Japanese sounds'],
    vocabulary: [
      {
        id: 'ja-v1',
        word: 'こんにちは (Konnichiwa)',
        translation: 'Hello / Good afternoon',
        phonetic: 'kohn-nee-chee-wah',
        partOfSpeech: 'greeting',
      },
      {
        id: 'ja-v2',
        word: 'ありがとう (Arigatou)',
        translation: 'Thank you',
        phonetic: 'ah-ree-gah-toh',
        partOfSpeech: 'phrase',
      },
    ],
    phrases: [
      {
        id: 'ja-p1',
        original: 'はじめまして (Hajimemashite)',
        translation: 'Nice to meet you',
        phonetic: 'ha-jee-meh-mah-shee-teh',
      },
    ],
    activities: [
      {
        id: 'ja-u1-l1-a1',
        type: 'multiple-choice',
        question: 'What does "こんにちは" (Konnichiwa) mean?',
        instruction: 'Select the correct translation',
        xp: 5,
        options: ['Hello', 'Goodbye', 'Thank you', 'Excuse me'],
        correctAnswer: 'Hello',
      },
    ],
  },
  {
    id: 'ja-u1-l2',
    unitId: 'ja-u1',
    title: 'AI Teacher Video Session: Ken Sensei',
    description: 'Live Japanese practice with AI Teacher Ken Sensei.',
    order: 2,
    type: 'ai-video',
    xpAwarded: 30,
    estimatedMinutes: 7,
    goals: ['Practice polite Japanese greetings and self-introductions in real time'],
    vocabulary: [
      {
        id: 'ja-v3',
        word: 'よろしくおねがいします',
        translation: 'Pleased to work with you / Nice to meet you',
        phonetic: 'yo-ro-shi-ku o-ne-gai-shi-ma-su',
      },
    ],
    phrases: [
      {
        id: 'ja-p2',
        original: 'わたしは Alex です。',
        translation: 'I am Alex.',
        phonetic: 'wa-ta-shi wa Alex desu',
      },
    ],
    activities: [
      {
        id: 'ja-u1-l2-a1',
        type: 'ai-video-teacher',
        question: 'Live Japanese Conversation with Ken Sensei',
        instruction: 'Practice basic Japanese greetings on video stream',
        xp: 30,
        avatarId: 'ken-ja-teacher',
        teacherPersona: {
          name: 'Ken Sensei',
          title: 'Japanese Native Educator',
          accent: 'Standard Tokyo Japanese',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
        },
        lessonTopic: 'Self Introductions (Jikoshoukai)',
        targetKeyPhrases: ['Konnichiwa!', 'Hajimemashite', 'Watashi wa... desu', 'Yoroshiku onegaishimasu'],
        systemPrompt:
          'You are Ken Sensei, a polite and supportive Japanese teacher from Tokyo. Help students introduce themselves in Japanese with confidence.',
      },
    ],
  },
];

export const ALL_LESSONS: Lesson[] = [...SPANISH_LESSONS];

export const getLessonById = (id: string): Lesson | undefined => {
  return (
    SPANISH_LESSONS.find((l) => l.id === id) ||
    [
      ...SPANISH_LESSONS,
      ...FR_LESSONS_MOCK,
      ...DE_LESSONS_MOCK,
      ...JA_LESSONS_MOCK,
    ].find((l) => l.id === id)
  );
};

const FR_LESSONS_MOCK = SPANISH_LESSONS.filter((l) => l.id.startsWith('fr-'));
const DE_LESSONS_MOCK = SPANISH_LESSONS.filter((l) => l.id.startsWith('de-'));
const JA_LESSONS_MOCK = SPANISH_LESSONS.filter((l) => l.id.startsWith('ja-'));

export const getLessonsForUnit = (unitId: string): Lesson[] => {
  return [
    ...SPANISH_LESSONS,
  ].filter((l) => l.unitId === unitId);
};
