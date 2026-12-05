'use strict';

/* ============================================================
   Данные курса «Английский язык»
   ============================================================ */

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  StudyHub.data = StudyHub.data || {};

  const RULES = [
    {
      category: 'basics',
      categoryLabel: 'Основа',
      title: 'Порядок слов в предложении',
      body: `<p>В английском утвердительном предложении обычно действует схема: <b>подлежащее → глагол → остальные члены</b>.</p>`,
      examples: [
        `I read books. — Я читаю книги.`,
        `She likes tea. — Она любит чай.`,
        `We study English. — Мы изучаем английский.`
      ],
      tip: `<strong>Запомните:</strong> в отличие от русского, порядок слов в английском почти не меняется.`
    },
    {
      category: 'basics',
      categoryLabel: 'Основа',
      title: 'Глагол to be',
      body: `<p>В Present Simple у глагола <b>to be</b> три формы: <b>am, is, are</b>. В русском предложении этот глагол часто не переводится.</p>`,
      examples: [
        `I <b>am</b> a student. — Я студент.`,
        `She <b>is</b> at home. — Она дома.`,
        `They <b>are</b> friends. — Они друзья.`
      ],
      tip: `<strong>Запомните:</strong> I am; he / she / it is; we / you / they are.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Артикли a, an, the',
      body: `<p><b>A/an</b> — неопределённый артикль для исчисляемого существительного в единственном числе. <b>The</b> — определённый артикль, когда предмет уже известен.</p>`,
      examples: [
        `a cat, an apple, the sun`,
        `I have <b>a</b> book. <b>The</b> book is new.`,
        `an hour, a university`
      ],
      tip: `<strong>Важно:</strong> выбор a/an зависит от звука: <em>an hour</em> (гласный звук), <em>a university</em> (звук [j]).`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Множественное число',
      body: `<p>Обычно к существительному добавляется <b>-s</b> или <b>-es</b>. Некоторые формы нужно запомнить отдельно.</p>`,
      examples: [
        `book — books, box — boxes, city — cities`,
        `child — children, man — men, woman — women`,
        `mouse — mice, foot — feet`
      ],
      tip: `<strong>Правило:</strong> после s, ss, sh, ch, x, o часто пишется -es; y после согласной превращается в -ies.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Present Simple',
      body: `<p>Время Present Simple описывает регулярные действия, привычки и факты. В третьем лице единственного числа к глаголу добавляется <b>-s/-es</b>.</p>`,
      examples: [
        `I <b>work</b> every day.`,
        `She <b>works</b> in a school.`,
        `We <b>do not watch</b> TV in the morning.`
      ],
      tip: `<strong>В вопросах и отрицаниях:</strong> используйте do/does + инфинитив: Does she work? She does not work.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Present Continuous',
      body: `<p>Present Continuous описывает действие, которое происходит сейчас или в этот период. Формула: <b>am/is/are + глагол с -ing</b>.</p>`,
      examples: [
        `I <b>am reading</b> now.`,
        `They <b>are playing</b> football.`,
        `She <b>is not sleeping</b>.`
      ],
      tip: `<strong>Не забывайте:</strong> глаголы состояния (know, like, want) обычно не употребляются в Continuous.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Вопросы',
      body: `<p>Вопрос строится по схеме: <b>вопросительное слово + вспомогательный глагол + подлежащее + основной глагол</b>.</p>`,
      examples: [
        `Do you like tea?`,
        `Where does she live?`,
        `Are they ready?`
      ],
      tip: `<strong>В Present Simple:</strong> для he/she/it используйте does, а основной глагол ставьте в инфинитив.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Отрицания',
      body: `<p>Для отрицания используйте <b>not</b> после вспомогательного глагола. В Present Simple нужны <b>do not / does not</b>.</p>`,
      examples: [
        `I <b>do not know</b>.`,
        `She <b>doesn’t like</b> coffee.`,
        `They <b>aren’t</b> here.`
      ],
      tip: `<strong>Помните:</strong> doesn’t уже содержит -s, поэтому основной глагол остаётся без окончания.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Притяжательные местоимения',
      body: `<p><b>My, your, his, her, its, our, their</b> стоят перед существительным. <b>Mine, yours, his, hers, ours, theirs</b> употребляются самостоятельно.</p>`,
      examples: [
        `This is <b>my</b> book.`,
        `The book is <b>mine</b>.`,
        `Their house is big.`
      ],
      tip: `<strong>Не путайте:</strong> its — притяжательное местоимение, it’s — сокращение от it is.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'There is / There are',
      body: `<p><b>There is</b> используется с единственным числом и неисчисляемыми существительными, <b>there are</b> — со множественным.</p>`,
      examples: [
        `There <b>is</b> a park near my house.`,
        `There <b>are</b> two cats in the room.`,
        `Is there any water?`
      ],
      tip: `<strong>Сравните:</strong> There is water. — There are apples.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Степени сравнения',
      body: `<p>Короткие прилагательные получают <b>-er / -est</b>, длинные — <b>more / the most</b>. Некоторые формы образуются особым способом.</p>`,
      examples: [
        `big — bigger — the biggest`,
        `interesting — more interesting — the most interesting`,
        `good — better — the best`
      ],
      tip: `<strong>Не говорите:</strong> more bigger. Используйте либо -er, либо more.`
    },
    {
      category: 'lexis',
      categoryLabel: 'Лексика',
      title: 'Предлоги in, on, at',
      body: `<p>Эти предлоги используются и для места, и для времени. Запомните основные случаи.</p>`,
      examples: [
        `<b>at</b> 7 o’clock, <b>on</b> Monday, <b>in</b> July`,
        `The book is <b>on</b> the table.`,
        `She is <b>at</b> home.`
      ],
      tip: `<strong>Для времени:</strong> at — точное время, on — день или дата, in — месяц, год или часть дня.`
    }
  ];

  const LETTER_TYPES = {
    vowel: 'Гласная',
    consonant: 'Согласная'
  };

  const ALPHABET = [
    { u: 'A', l: 'a', name: 'эй', type: 'vowel', sound: '[eɪ]', word: 'apple', plain: 'apple', note: 'яблоко · [ˈæp.əl]' },
    { u: 'B', l: 'b', name: 'би', type: 'consonant', sound: '[biː]', word: 'book', plain: 'book', note: 'книга · [bʊk]' },
    { u: 'C', l: 'c', name: 'си', type: 'consonant', sound: '[siː]', word: 'cat', plain: 'cat', note: 'кошка · [kæt]' },
    { u: 'D', l: 'd', name: 'ди', type: 'consonant', sound: '[diː]', word: 'dog', plain: 'dog', note: 'собака · [dɒɡ]' },
    { u: 'E', l: 'e', name: 'и', type: 'vowel', sound: '[iː]', word: 'eat', plain: 'eat', note: 'есть · [iːt]' },
    { u: 'F', l: 'f', name: 'эф', type: 'consonant', sound: '[ef]', word: 'friend', plain: 'friend', note: 'друг · [frend]' },
    { u: 'G', l: 'g', name: 'джи', type: 'consonant', sound: '[dʒiː]', word: 'go', plain: 'go', note: 'идти · [ɡəʊ]' },
    { u: 'H', l: 'h', name: 'эйч', type: 'consonant', sound: '[eɪtʃ]', word: 'house', plain: 'house', note: 'дом · [haʊs]' },
    { u: 'I', l: 'i', name: 'ай', type: 'vowel', sound: '[aɪ]', word: 'ice', plain: 'ice', note: 'лёд · [aɪs]' },
    { u: 'J', l: 'j', name: 'джей', type: 'consonant', sound: '[dʒeɪ]', word: 'juice', plain: 'juice', note: 'сок · [dʒuːs]' },
    { u: 'K', l: 'k', name: 'кей', type: 'consonant', sound: '[keɪ]', word: 'key', plain: 'key', note: 'ключ · [kiː]' },
    { u: 'L', l: 'l', name: 'эл', type: 'consonant', sound: '[el]', word: 'listen', plain: 'listen', note: 'слушать · [ˈlɪs.ən]' },
    { u: 'M', l: 'm', name: 'эм', type: 'consonant', sound: '[em]', word: 'morning', plain: 'morning', note: 'утро · [ˈmɔː.nɪŋ]' },
    { u: 'N', l: 'n', name: 'эн', type: 'consonant', sound: '[en]', word: 'name', plain: 'name', note: 'имя · [neɪm]' },
    { u: 'O', l: 'o', name: 'оу', type: 'vowel', sound: '[əʊ]', word: 'open', plain: 'open', note: 'открывать · [ˈəʊ.pən]' },
    { u: 'P', l: 'p', name: 'пи', type: 'consonant', sound: '[piː]', word: 'please', plain: 'please', note: 'пожалуйста · [pliːz]' },
    { u: 'Q', l: 'q', name: 'кью', type: 'consonant', sound: '[kjuː]', word: 'question', plain: 'question', note: 'вопрос · [ˈkwes.tʃən]' },
    { u: 'R', l: 'r', name: 'ар', type: 'consonant', sound: '[ɑːr]', word: 'read', plain: 'read', note: 'читать · [riːd]' },
    { u: 'S', l: 's', name: 'эс', type: 'consonant', sound: '[es]', word: 'school', plain: 'school', note: 'школа · [skuːl]' },
    { u: 'T', l: 't', name: 'ти', type: 'consonant', sound: '[tiː]', word: 'tea', plain: 'tea', note: 'чай · [tiː]' },
    { u: 'U', l: 'u', name: 'ю', type: 'vowel', sound: '[juː]', word: 'use', plain: 'use', note: 'использовать · [juːz]' },
    { u: 'V', l: 'v', name: 'ви', type: 'consonant', sound: '[viː]', word: 'very', plain: 'very', note: 'очень · [ˈver.i]' },
    { u: 'W', l: 'w', name: 'дабл-ю', type: 'consonant', sound: '[ˈdʌb.əl.juː]', word: 'water', plain: 'water', note: 'вода · [ˈwɔː.tər]' },
    { u: 'X', l: 'x', name: 'экс', type: 'consonant', sound: '[eks]', word: 'box', plain: 'box', note: 'коробка · [bɒks]' },
    { u: 'Y', l: 'y', name: 'уай', type: 'consonant', sound: '[waɪ]', word: 'yellow', plain: 'yellow', note: 'жёлтый · [ˈjel.əʊ]' },
    { u: 'Z', l: 'z', name: 'зед / зи', type: 'consonant', sound: '[zed] / [ziː]', word: 'zoo', plain: 'zoo', note: 'зоопарк · [zuː]' }
  ];

  const EXERCISES = {
    basics: {
      title: 'База',
      description: 'Местоимения, to be, артикли и простые фразы.',
      questions: [
        {
          type: 'choice',
          level: 'basic',
          topic: 'be',
          question: `Выберите правильную форму: «She ___ a teacher».`,
          options: ['am', 'is', 'are', 'be'],
          correct: 1,
          explanation: `Для he, she и it в Present Simple используется <b>is</b>: She is a teacher.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'pronouns',
          question: `Какое местоимение подходит: «___ are friends»?`,
          options: ['We', 'He', 'She', 'It'],
          correct: 0,
          explanation: `С <b>are</b> используются we, you или they. Подходит <b>We are friends</b>.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'articles',
          question: `Выберите артикль: «I have ___ apple».`,
          options: ['a', 'an', 'the', '— (без артикля)'],
          correct: 1,
          explanation: `Перед гласным звуком в слове apple используется <b>an</b>: an apple.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'plurals',
          question: `Образуйте множественное число: «one box — two ___».`,
          options: ['boxs', 'boxes', 'boxies', 'box'],
          correct: 1,
          explanation: `После x пишется <b>-es</b>: box — boxes.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'vocabulary',
          question: `Что значит «Good morning»?`,
          options: ['Доброе утро', 'Доброй ночи', 'До свидания', 'Спасибо'],
          correct: 0,
          explanation: `<b>Good morning</b> — «доброе утро». Это приветствие используется до полудня.`
        },
        {
          type: 'input',
          level: 'basic',
          topic: 'be',
          question: `Вставьте пропущенное слово: «I ___ from Russia».`,
          placeholder: 'Форма глагола to be',
          answers: ['am'],
          explanation: `С местоимением I используется форма <b>am</b>: I am from Russia.`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'negation',
          question: `Выберите правильный вариант: «She ___ like coffee».`,
          options: [`doesn’t`, `don’t`, `isn’t`, `aren’t`],
          correct: 0,
          explanation: `Для he, she и it в Present Simple отрицание строится с <b>doesn’t</b>: She doesn’t like coffee.`
        },
        {
          type: 'choice',
          level: 'hard',
          topic: 'questions',
          question: `Выберите правильный порядок слов в вопросе.`,
          options: ['Where do you live?', 'Where you do live?', 'Where live you?', 'Do where you live?'],
          correct: 0,
          explanation: `Схема вопроса: <b>Where + do + you + live?</b> В Present Simple нужен вспомогательный глагол do.`
        }
      ]
    },
    grammar: {
      title: 'Грамматика',
      description: 'Present Simple, Continuous, вопросы и артикли.',
      questions: [
        {
          type: 'choice',
          level: 'medium',
          topic: 'present_simple',
          question: `Выберите правильную форму: «He ___ to school every day».`,
          options: ['go', 'goes', 'going', 'is go'],
          correct: 1,
          explanation: `В Present Simple после he/she/it добавляется <b>-es</b>: He goes to school.`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'present_continuous',
          question: `What is happening now? «Look! It ___».`,
          options: ['rains', 'is raining', 'rain', 'rained'],
          correct: 1,
          explanation: `Действие происходит сейчас, поэтому нужна форма <b>is raining</b> (Present Continuous).`
        },
        {
          type: 'input',
          level: 'medium',
          topic: 'present_continuous',
          question: `Вставьте форму глагола: «They ___ playing football now».`,
          placeholder: 'am / is / are',
          answers: ['are'],
          explanation: `С they используется форма <b>are</b>: They are playing football now.`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'questions',
          question: `Выберите правильный вопрос: «___ she like tea?»`,
          options: ['Does', 'Do', 'Is', 'Are'],
          correct: 0,
          explanation: `Для he/she/it в Present Simple вопрос начинается с <b>Does</b>: Does she like tea?`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'articles',
          question: `Выберите вариант для общего смысла: «I like ___ music».`,
          options: ['— (без артикля)', 'a', 'the', 'an'],
          correct: 0,
          explanation: `Если речь о музыке в целом, артикль не нужен: <b>I like music</b>.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'possessives',
          question: `Выберите притяжательное местоимение: «This is ___ book».`,
          options: ['my', 'me', 'I', 'mine'],
          correct: 0,
          explanation: `Перед существительным используется <b>my</b>: This is my book. <b>Mine</b> употребляется без существительного.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'there_is',
          question: `Выберите правильную форму: «There ___ two cats in the room».`,
          options: ['is', 'are', 'be', 'am'],
          correct: 1,
          explanation: `Two cats — множественное число, поэтому используется <b>There are</b>.`
        },
        {
          type: 'input',
          level: 'hard',
          topic: 'negation',
          question: `Вставьте недостающее слово: «She ___ like tea».`,
          placeholder: `doesn’t / does not`,
          answers: [`doesn’t`, `doesn't`, 'does not', 'doesnt'],
          explanation: `Отрицание в Present Simple для she: <b>doesn’t</b> (does not) + инфинитив like.`
        }
      ]
    },
    vocabulary: {
      title: 'Лексика',
      description: 'Повседневные слова, числа, цвета и вежливые фразы.',
      questions: [
        {
          type: 'choice',
          level: 'basic',
          topic: 'vocabulary',
          question: `Как по-английски «спасибо»?`,
          options: ['Thank you', 'Please', 'Sorry', 'Hello'],
          correct: 0,
          explanation: `<b>Thank you</b> — «спасибо». <b>Please</b> — «пожалуйста» при просьбе.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'vocabulary',
          question: `Выберите перевод слова «friend».`,
          options: ['друг', 'семья', 'учитель', 'город'],
          correct: 0,
          explanation: `<b>Friend</b> — «друг». Family — семья, teacher — учитель, city — город.`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'prepositions',
          question: `Выберите предлог: «Put the book ___ the table».`,
          options: ['on', 'in', 'at', 'to'],
          correct: 0,
          explanation: `Предмет находится на поверхности стола, поэтому используется <b>on the table</b>.`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'prepositions',
          question: `Выберите предлог: «We meet ___ Monday».`,
          options: ['on', 'in', 'at', 'to'],
          correct: 0,
          explanation: `С днями недели используется <b>on</b>: on Monday.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'vocabulary',
          question: `The sun is ___.`,
          options: ['yellow', 'blue', 'green', 'black'],
          correct: 0,
          explanation: `The sun is yellow — «солнце жёлтое». Blue — синий, green — зелёный, black — чёрный.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'vocabulary',
          question: `Seven + three = ___.`,
          options: ['ten', 'twelve', 'eleven', 'thirteen'],
          correct: 0,
          explanation: `Seven (7) + three (3) = <b>ten</b> (10).`
        },
        {
          type: 'input',
          level: 'basic',
          topic: 'vocabulary',
          question: `Напишите по-английски: «пожалуйста» (при просьбе).`,
          placeholder: 'Одно слово',
          answers: ['please'],
          explanation: `При просьбе используется <b>please</b>: Please help me.`
        },
        {
          type: 'choice',
          level: 'hard',
          topic: 'vocabulary',
          question: `Как вежливо попросить: «Не могли бы вы помочь?»`,
          options: ['Could you help me?', 'Help me now.', 'You help.', 'Give me help.'],
          correct: 0,
          explanation: `Вежливая просьба начинается с <b>Could you…?</b>: Could you help me?`
        }
      ]
    }
  };

  const WORDS = [
    { word: 'apple', plain: 'apple', transcription: '/ˈæp.əl/', pos: 'сущ.', meaning: 'яблоко', example: 'I eat an apple every day. — Я ем яблоко каждый день.' },
    { word: 'book', plain: 'book', transcription: '/bʊk/', pos: 'сущ.', meaning: 'книга', example: 'I read a book in the evening. — Я читаю книгу вечером.' },
    { word: 'cat', plain: 'cat', transcription: '/kæt/', pos: 'сущ.', meaning: 'кошка', example: 'The cat sleeps on the sofa. — Кошка спит на диване.' },
    { word: 'dog', plain: 'dog', transcription: '/dɒɡ/', pos: 'сущ.', meaning: 'собака', example: 'My dog likes to play. — Моя собака любит играть.' },
    { word: 'house', plain: 'house', transcription: '/haʊs/', pos: 'сущ.', meaning: 'дом', example: 'We live in a big house. — Мы живём в большом доме.' },
    { word: 'water', plain: 'water', transcription: '/ˈwɔː.tər/', pos: 'сущ.', meaning: 'вода', example: 'Can I have some water? — Можно мне воды?' },
    { word: 'friend', plain: 'friend', transcription: '/frend/', pos: 'сущ.', meaning: 'друг', example: 'My friend helps me. — Мой друг помогает мне.' },
    { word: 'family', plain: 'family', transcription: '/ˈfæm.əl.i/', pos: 'сущ.', meaning: 'семья', example: 'I love my family. — Я люблю свою семью.' },
    { word: 'school', plain: 'school', transcription: '/skuːl/', pos: 'сущ.', meaning: 'школа', example: 'Our school is near the park. — Наша школа рядом с парком.' },
    { word: 'teacher', plain: 'teacher', transcription: '/ˈtiː.tʃər/', pos: 'сущ.', meaning: 'учитель', example: 'The teacher explains the rule. — Учитель объясняет правило.' },
    { word: 'student', plain: 'student', transcription: '/ˈstjuː.dənt/', pos: 'сущ.', meaning: 'студент', example: 'She is a student. — Она студентка.' },
    { word: 'city', plain: 'city', transcription: '/ˈsɪt.i/', pos: 'сущ.', meaning: 'город', example: 'Moscow is a big city. — Москва — большой город.' },
    { word: 'country', plain: 'country', transcription: '/ˈkʌn.tri/', pos: 'сущ.', meaning: 'страна', example: 'Russia is a large country. — Россия — большая страна.' },
    { word: 'morning', plain: 'morning', transcription: '/ˈmɔː.nɪŋ/', pos: 'сущ.', meaning: 'утро', example: 'I drink coffee in the morning. — Я пью кофе утром.' },
    { word: 'evening', plain: 'evening', transcription: '/ˈiːv.nɪŋ/', pos: 'сущ.', meaning: 'вечер', example: 'We meet in the evening. — Мы встречаемся вечером.' },
    { word: 'week', plain: 'week', transcription: '/wiːk/', pos: 'сущ.', meaning: 'неделя', example: 'There are seven days in a week. — В неделе семь дней.' },
    { word: 'today', plain: 'today', transcription: '/təˈdeɪ/', pos: 'нареч.', meaning: 'сегодня', example: 'Today is Monday. — Сегодня понедельник.' },
    { word: 'tomorrow', plain: 'tomorrow', transcription: '/təˈmɒr.əʊ/', pos: 'нареч.', meaning: 'завтра', example: 'See you tomorrow! — До завтра!' },
    { word: 'red', plain: 'red', transcription: '/red/', pos: 'прил.', meaning: 'красный', example: 'Her favourite colour is red. — Её любимый цвет — красный.' },
    { word: 'blue', plain: 'blue', transcription: '/bluː/', pos: 'прил.', meaning: 'синий', example: 'The sky is blue. — Небо синее.' },
    { word: 'green', plain: 'green', transcription: '/ɡriːn/', pos: 'прил.', meaning: 'зелёный', example: 'The leaves are green. — Листья зелёные.' },
    { word: 'yellow', plain: 'yellow', transcription: '/ˈjel.əʊ/', pos: 'прил.', meaning: 'жёлтый', example: 'The sun looks yellow. — Солнце кажется жёлтым.' },
    { word: 'one', plain: 'one', transcription: '/wʌn/', pos: 'числ.', meaning: 'один', example: 'I have one brother. — У меня один брат.' },
    { word: 'two', plain: 'two', transcription: '/tuː/', pos: 'числ.', meaning: 'два', example: 'She has two sisters. — У неё две сестры.' },
    { word: 'three', plain: 'three', transcription: '/θriː/', pos: 'числ.', meaning: 'три', example: 'Three plus four is seven. — Три плюс четыре — семь.' },
    { word: 'eat', plain: 'eat', transcription: '/iːt/', pos: 'глаг.', meaning: 'есть, принимать пищу', example: 'I eat fruit every day. — Я ем фрукты каждый день.' },
    { word: 'drink', plain: 'drink', transcription: '/drɪŋk/', pos: 'глаг.', meaning: 'пить', example: 'We drink tea in the evening. — Мы пьём чай вечером.' },
    { word: 'go', plain: 'go', transcription: '/ɡəʊ/', pos: 'глаг.', meaning: 'идти, ехать', example: 'They go to school by bus. — Они ездят в школу на автобусе.' },
    { word: 'come', plain: 'come', transcription: '/kʌm/', pos: 'глаг.', meaning: 'приходить', example: 'Please come to my party. — Пожалуйста, приходи на мою вечеринку.' },
    { word: 'see', plain: 'see', transcription: '/siː/', pos: 'глаг.', meaning: 'видеть', example: 'I can see the sea. — Я вижу море.' },
    { word: 'speak', plain: 'speak', transcription: '/spiːk/', pos: 'глаг.', meaning: 'говорить', example: 'Do you speak English? — Вы говорите по-английски?' },
    { word: 'listen', plain: 'listen', transcription: '/ˈlɪs.ən/', pos: 'глаг.', meaning: 'слушать', example: 'I listen to music. — Я слушаю музыку.' },
    { word: 'read', plain: 'read', transcription: '/riːd/', pos: 'глаг.', meaning: 'читать', example: 'I read every evening. — Я читаю каждый вечер.' },
    { word: 'write', plain: 'write', transcription: '/raɪt/', pos: 'глаг.', meaning: 'писать', example: 'Please write your name. — Пожалуйста, напишите своё имя.' },
    { word: 'happy', plain: 'happy', transcription: '/ˈhæp.i/', pos: 'прил.', meaning: 'счастливый', example: 'She is happy today. — Она счастлива сегодня.' },
    { word: 'big', plain: 'big', transcription: '/bɪɡ/', pos: 'прил.', meaning: 'большой', example: 'It is a big city. — Это большой город.' },
    { word: 'small', plain: 'small', transcription: '/smɔːl/', pos: 'прил.', meaning: 'маленький', example: 'The cup is small. — Чашка маленькая.' },
    { word: 'beautiful', plain: 'beautiful', transcription: '/ˈbjuː.tɪ.fəl/', pos: 'прил.', meaning: 'красивый', example: 'What a beautiful garden! — Какой красивый сад!' },
    { word: 'travel', plain: 'travel', transcription: '/ˈtræv.əl/', pos: 'глаг.', meaning: 'путешествовать', example: 'I want to travel. — Я хочу путешествовать.' },
    { word: 'hello', plain: 'hello', transcription: '/həˈləʊ/', pos: 'межд.', meaning: 'привет', example: 'Hello! How are you? — Привет! Как дела?' }
  ];

  const LEVELS = {
    basic: 'Базовый',
    medium: 'Средний',
    hard: 'Сложный'
  };

  const TOPICS = {
    be: { label: 'Глагол to be', hint: 'Повторите формы am / is / are и их согласование с местоимениями.' },
    pronouns: { label: 'Личные местоимения', hint: 'Запомните пары: I — am, he/she/it — is, we/you/they — are.' },
    articles: { label: 'Артикли', hint: 'Повторите a/an/the: неопределённый артикль, определённый артикль и случаи без артикля.' },
    plurals: { label: 'Множественное число', hint: 'Повторите окончания -s/-es и основные исключения.' },
    present_simple: { label: 'Present Simple', hint: 'Помните про -s/-es в третьем лице и вспомогательные do/does.' },
    present_continuous: { label: 'Present Continuous', hint: 'Повторите формулу am/is/are + V-ing и случаи употребления.' },
    questions: { label: 'Вопросительные предложения', hint: 'Повторите порядок слов и выбор do/does.' },
    negation: { label: 'Отрицания', hint: 'Используйте don’t/doesn’t + инфинитив; не добавляйте -s к основному глаголу.' },
    possessives: { label: 'Притяжательные местоимения', hint: 'Различайте my/mine, your/yours и другие пары.' },
    there_is: { label: 'There is / There are', hint: 'Согласуйте there is/are с числом следующего существительного.' },
    prepositions: { label: 'Предлоги места и времени', hint: 'Запомните базовые сочетания in/on/at и потренируйтесь на примерах.' },
    comparatives: { label: 'Степени сравнения', hint: 'Используйте -er/-est или more/most, но не оба способа сразу.' },
    vocabulary: { label: 'Базовая лексика', hint: 'Повторяйте слова по темам и составляйте с ними короткие фразы.' }
  };

  StudyHub.data.english = {
    id: 'english',
    title: 'Английский язык',
    speechLang: 'en-US',
    rules: RULES,
    ruleCategories: [
      { id: 'all', label: 'Все' },
      { id: 'basics', label: 'Основа' },
      { id: 'grammar', label: 'Грамматика' },
      { id: 'lexis', label: 'Лексика' }
    ],
    letterTypes: LETTER_TYPES,
    alphabet: ALPHABET,
    exercises: EXERCISES,
    words: WORDS,
    levels: LEVELS,
    topics: TOPICS
  };
})();
