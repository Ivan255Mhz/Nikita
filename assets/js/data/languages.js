'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};

  StudyHub.languageOptions = {
    levels: [
      { id: 'start', label: 'С нуля', note: 'Первые слова и фразы' },
      { id: 'basic', label: 'Базовый', note: 'A1–A2' },
      { id: 'medium', label: 'Средний', note: 'B1–B2' },
      { id: 'advanced', label: 'Продвинутый', note: 'C1+' }
    ],
    goals: [
      { id: 'travel', label: 'Путешествия', note: 'Поездки и общение' },
      { id: 'work', label: 'Работа', note: 'Деловая лексика' },
      { id: 'study', label: 'Учёба', note: 'Тексты и экзамены' },
      { id: 'self', label: 'Для себя', note: 'В своём темпе' }
    ]
  };

  StudyHub.languages = [
    {
      id: 'en',
      name: 'Английский',
      native: 'English',
      lang: 'en',
      speech: 'en-US',
      flag: 'gb',
      greeting: 'Hello!',
      pronunciation: '[həˈləʊ]',
      note: 'Самый частый выбор для старта: много материалов и простая база.',
      course: '../english/',
      phrases: [
        { native: 'Hello', ru: 'Привет', transcription: 'хэлло́у' },
        { native: 'Thank you', ru: 'Спасибо', transcription: 'сэ́нк ю' },
        { native: 'Please', ru: 'Пожалуйста', transcription: 'плиз' },
        { native: 'Yes', ru: 'Да', transcription: 'йес' },
        { native: 'No', ru: 'Нет', transcription: 'ноу' },
        { native: 'Goodbye', ru: 'До свидания', transcription: 'гудба́й' }
      ]
    },
    {
      id: 'de',
      name: 'Немецкий',
      native: 'Deutsch',
      lang: 'de',
      speech: 'de-DE',
      flag: 'de',
      greeting: 'Hallo!',
      pronunciation: '[ˈhalo]',
      note: 'Строгая грамматика и прозрачное чтение — хорошая база для логики.',
      phrases: [
        { native: 'Hallo', ru: 'Привет', transcription: 'ха́лло' },
        { native: 'Danke', ru: 'Спасибо', transcription: 'да́нкэ' },
        { native: 'Bitte', ru: 'Пожалуйста', transcription: 'би́тэ' },
        { native: 'Ja', ru: 'Да', transcription: 'я' },
        { native: 'Nein', ru: 'Нет', transcription: 'найн' },
        { native: 'Tschüss', ru: 'Пока', transcription: 'чюс' }
      ]
    },
    {
      id: 'fr',
      name: 'Французский',
      native: 'Français',
      lang: 'fr',
      speech: 'fr-FR',
      flag: 'fr',
      greeting: 'Bonjour !',
      pronunciation: '[bɔ̃ʒuʁ]',
      note: 'Мелодичное произношение и богатая лексика для путешествий.',
      phrases: [
        { native: 'Bonjour', ru: 'Здравствуйте', transcription: 'бонжу́р' },
        { native: 'Merci', ru: 'Спасибо', transcription: 'мерси́' },
        { native: "S'il vous plaît", ru: 'Пожалуйста', transcription: 'силь ву пле́' },
        { native: 'Oui', ru: 'Да', transcription: 'уи́' },
        { native: 'Non', ru: 'Нет', transcription: 'нон' },
        { native: 'Au revoir', ru: 'До свидания', transcription: 'о рёвуа́р' }
      ]
    },
    {
      id: 'es',
      name: 'Испанский',
      native: 'Español',
      lang: 'es',
      speech: 'es-ES',
      flag: 'es',
      greeting: '¡Hola!',
      pronunciation: '[ˈola]',
      note: 'Понятное чтение и огромное количество носителей языка.',
      phrases: [
        { native: 'Hola', ru: 'Привет', transcription: 'о́ла' },
        { native: 'Gracias', ru: 'Спасибо', transcription: 'гра́сиас' },
        { native: 'Por favor', ru: 'Пожалуйста', transcription: 'пор фаво́р' },
        { native: 'Sí', ru: 'Да', transcription: 'си' },
        { native: 'No', ru: 'Нет', transcription: 'но' },
        { native: 'Adiós', ru: 'До свидания', transcription: 'адио́с' }
      ]
    },
    {
      id: 'it',
      name: 'Итальянский',
      native: 'Italiano',
      lang: 'it',
      speech: 'it-IT',
      flag: 'it',
      greeting: 'Ciao!',
      pronunciation: '[ˈtʃaːo]',
      note: 'Музыкальная интонация и лексика, знакомая по культуре.',
      phrases: [
        { native: 'Ciao', ru: 'Привет', transcription: 'ча́о' },
        { native: 'Grazie', ru: 'Спасибо', transcription: 'гра́цие' },
        { native: 'Per favore', ru: 'Пожалуйста', transcription: 'пер фаво́ре' },
        { native: 'Sì', ru: 'Да', transcription: 'си' },
        { native: 'No', ru: 'Нет', transcription: 'но' },
        { native: 'Arrivederci', ru: 'До свидания', transcription: 'арриведе́рчи' }
      ]
    },
    {
      id: 'zh',
      name: 'Китайский',
      native: '中文',
      lang: 'zh',
      speech: 'zh-CN',
      flag: 'cn',
      greeting: '你好!',
      pronunciation: 'nǐ hǎo',
      note: 'Иероглифы и тоны. Начните с произношения и базовых знаков.',
      course: '../chinese/',
      phrases: [
        { native: '你好', ru: 'Привет', transcription: 'ни ха́о' },
        { native: '谢谢', ru: 'Спасибо', transcription: 'сесе́' },
        { native: '请', ru: 'Пожалуйста', transcription: 'цин' },
        { native: '是', ru: 'Да', transcription: 'ши' },
        { native: '不', ru: 'Нет', transcription: 'бу' },
        { native: '再见', ru: 'До свидания', transcription: 'цзайцзя́нь' }
      ]
    },
    {
      id: 'ja',
      name: 'Японский',
      native: '日本語',
      lang: 'ja',
      speech: 'ja-JP',
      flag: 'jp',
      greeting: 'こんにちは',
      pronunciation: 'konnichiwa',
      note: 'Три письменные системы и уважительная речь — постепенный путь.',
      phrases: [
        { native: 'こんにちは', ru: 'Здравствуйте', transcription: 'коннити́ва' },
        { native: 'ありがとう', ru: 'Спасибо', transcription: 'аригато́' },
        { native: 'お願いします', ru: 'Пожалуйста', transcription: 'онэга́й сима́с' },
        { native: 'はい', ru: 'Да', transcription: 'хай' },
        { native: 'いいえ', ru: 'Нет', transcription: 'и́э' },
        { native: 'さようなら', ru: 'До свидания', transcription: 'саё́нара' }
      ]
    },
    {
      id: 'pl',
      name: 'Польский',
      native: 'Polski',
      lang: 'pl',
      speech: 'pl-PL',
      flag: 'pl',
      greeting: 'Cześć!',
      pronunciation: '[t͡ʂɛɕt͡ɕ]',
      note: 'Славянский язык с латинским алфавитом и знакомой лексикой.',
      phrases: [
        { native: 'Cześć', ru: 'Привет', transcription: 'чесць' },
        { native: 'Dziękuję', ru: 'Спасибо', transcription: 'дзеньку́е' },
        { native: 'Proszę', ru: 'Пожалуйста', transcription: 'про́шэ' },
        { native: 'Tak', ru: 'Да', transcription: 'так' },
        { native: 'Nie', ru: 'Нет', transcription: 'не' },
        { native: 'Do widzenia', ru: 'До свидания', transcription: 'до видзе́ня' }
      ]
    }
  ];
})();
