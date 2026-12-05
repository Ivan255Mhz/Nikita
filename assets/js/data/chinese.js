'use strict';

/* ============================================================
   Данные курса «Китайский язык»
   ============================================================ */

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  StudyHub.data = StudyHub.data || {};

  const RULES = [
    {
      category: 'basics',
      categoryLabel: 'Основа',
      title: 'Тоны',
      body: `<p>В путунхуа четыре основных тона и один нейтральный. Тон — часть слова: один и тот же слог с разным тоном может иметь разное значение.</p>`,
      examples: [
        `<b>māma</b> 妈妈 — мама (1-й тон: высокий и ровный)`,
        `<b>péngyou</b> 朋友 — друг (2-й тон: восходящий)`,
        `<b>nǐ hǎo</b> 你好 — привет (3-й тон: нисходяще-восходящий)`,
        `<b>shì</b> 是 — быть (4-й тон: резко нисходящий)`,
        `<b>ma</b> 吗 — вопросительная частица (нейтральный тон)`
      ],
      tip: `<strong>Совет:</strong> учите слово сразу с тоном и не заменяйте тон произвольной интонацией.`
    },
    {
      category: 'basics',
      categoryLabel: 'Основа',
      title: 'Пиньинь: чтение слогов',
      body: `<p><b>Пиньинь</b> — латинская запись китайских звуков. Слог обычно состоит из инициали и финали, например <b>b + a = ba</b>. Знак тона ставится над гласной.</p>`,
      examples: [
        `<b>nǐ hǎo</b> 你好 — привет`,
        `<b>xièxie</b> 谢谢 — спасибо`,
        `<b>Zhōngguó</b> 中国 — Китай`
      ],
      tip: `<strong>Запомните:</strong> ü пишется после n и l (nǚ, lǜ), а после j, q, x используется u (ju, qu, xu).`
    },
    {
      category: 'basics',
      categoryLabel: 'Основа',
      title: 'Личные местоимения',
      body: `<p>Базовые местоимения: <b>我 wǒ</b> — я, <b>你 nǐ</b> — ты, <b>他 tā</b> — он, <b>她 tā</b> — она. Во множественном числе добавляется <b>们 men</b>.</p>`,
      examples: [
        `我是学生。Wǒ shì xuésheng. — Я студент.`,
        `他是老师。Tā shì lǎoshī. — Он учитель.`,
        `我们学习汉语。Wǒmen xuéxí Hànyǔ. — Мы изучаем китайский.`
      ],
      tip: `<strong>Вежливо:</strong> 您 nín — вежливое «вы» для старших и официальных ситуаций.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Глагол 是 shì',
      body: `<p><b>是 shì</b> связывает два существительных: «A — это B». С прилагательными 是 обычно не используется — вместо него ставится <b>很 hěn</b>.</p>`,
      examples: [
        `我是学生。Wǒ shì xuésheng. — Я студент.`,
        `她是我朋友。Tā shì wǒ péngyou. — Она моя подруга.`,
        `我很好。Wǒ hěn hǎo. — У меня всё хорошо.`
      ],
      tip: `<strong>Не говорите</strong> 我是好. Правильно: 我很好 — «я в порядке / у меня всё хорошо».`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Порядок слов',
      body: `<p>Базовый порядок: <b>подлежащее + время + глагол + дополнение</b>. Обстоятельство времени обычно ставится перед глаголом.</p>`,
      examples: [
        `我喝茶。Wǒ hē chá. — Я пью чай.`,
        `我今天喝茶。Wǒ jīntiān hē chá. — Я сегодня пью чай.`,
        `他明天去中国。Tā míngtiān qù Zhōngguó. — Он завтра едет в Китай.`
      ],
      tip: `<strong>Сравните:</strong> 我今天喝茶 — «я сегодня пью чай», а не «я пью чай сегодня» по порядку слов.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Вопросы',
      body: `<p>Общий вопрос образуется с помощью частицы <b>吗 ma</b> в конце предложения. Специальный вопрос использует вопросительное слово вместо неизвестной части: 什么 shénme, 谁 shéi, 哪里 nǎlǐ.</p>`,
      examples: [
        `你好吗？Nǐ hǎo ma? — Как дела?`,
        `你叫什么名字？Nǐ jiào shénme míngzi? — Как тебя зовут?`,
        `你去哪里？Nǐ qù nǎlǐ? — Куда ты идёшь?`
      ],
      tip: `<strong>Не путайте:</strong> 吗 не используется вместе с вопросительным словом. Не говорите 你叫什么吗.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Отрицание',
      body: `<p><b>不 bù</b> отрицает обычные действия и состояния. <b>没有 méiyǒu</b> используется для отсутствия и отрицания принадлежности или прошлого действия; перед глаголом может стоять <b>没 méi</b>.</p>`,
      examples: [
        `我不喝咖啡。Wǒ bù hē kāfēi. — Я не пью кофе.`,
        `我没有钱。Wǒ méiyǒu qián. — У меня нет денег.`,
        `他没来。Tā méi lái. — Он не пришёл.`
      ],
      tip: `<strong>Запомните:</strong> 不 — «не» для настоящего и привычек, 没(有) — «нет / не было».`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Притяжательная частица 的 de',
      body: `<p><b>的 de</b> ставится между определением и существительным: мой → книга. С близкими родственниками частица часто опускается.</p>`,
      examples: [
        `这是我的书。Zhè shì wǒ de shū. — Это моя книга.`,
        `他是我的朋友。Tā shì wǒ de péngyou. — Он мой друг.`,
        `我妈妈很好。Wǒ māma hěn hǎo. — Моя мама в порядке.`
      ],
      tip: `<strong>Сравните:</strong> 我的书 — «моя книга», 我妈妈 — «моя мама» (так говорят чаще).`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Счётные слова',
      body: `<p>Между числом и существительным обычно ставится счётное слово: <b>个 ge</b> — универсальное, <b>本 běn</b> — для книг, <b>杯 bēi</b> — для чашек, <b>只 zhī</b> — для животных.</p>`,
      examples: [
        `一个人 yí ge rén — один человек`,
        `两本书 liǎng běn shū — две книги`,
        `一杯茶 yì bēi chá — одна чашка чая`
      ],
      tip: `<strong>Важно:</strong> с числом «два» перед счётным словом используется 两 liǎng, а не 二 èr.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: 'Числа',
      body: `<p>Числа от 1 до 10: 一 yī, 二 èr, 三 sān, 四 sì, 五 wǔ, 六 liù, 七 qī, 八 bā, 九 jiǔ, 十 shí. Десятки и сотни строятся по разрядам.</p>`,
      examples: [
        `十一 shíyī — одиннадцать`,
        `二十 èrshí — двадцать`,
        `一百 yìbǎi — сто`
      ],
      tip: `<strong>В номерах</strong> телефонов и адресах цифры часто читают по одной: 一二三 — один-два-три.`
    },
    {
      category: 'grammar',
      categoryLabel: 'Грамматика',
      title: '有 yǒu и 在 zài',
      body: `<p><b>有 yǒu</b> — «иметь / есть», отрицание — <b>没有 méiyǒu</b>. <b>在 zài</b> указывает на местонахождение: «быть в / находиться».</p>`,
      examples: [
        `我有一个弟弟。Wǒ yǒu yí ge dìdi. — У меня есть младший брат.`,
        `我没有姐姐。Wǒ méiyǒu jiějie. — У меня нет старшей сестры.`,
        `他在学校。Tā zài xuéxiào. — Он в школе.`
      ],
      tip: `<strong>Не путайте:</strong> 有 — наличие, 在 — место. «У меня есть» — 我有, «я нахожусь» — 我在.`
    },
    {
      category: 'lexis',
      categoryLabel: 'Лексика',
      title: 'Приветствия и вежливость',
      body: `<p>Простые формулы вежливости, с которых удобно начать разговор.</p>`,
      examples: [
        `你好！Nǐ hǎo! — Привет!`,
        `谢谢！Xièxie! — Спасибо!`,
        `不客气。Bú kèqi. — Не за что.`,
        `对不起。Duìbuqǐ. — Извините.`,
        `再见！Zàijiàn! — До свидания!`
      ],
      tip: `<strong>Ответ на 谢谢</strong> часто 不客气 — «не за что». 没关系 — «ничего страшного».`
    }
  ];

  const LETTER_TYPES = {
    initial: 'Инициаль',
    tone: 'Тон'
  };

  const ALPHABET = [
    { u: 'b', l: '', name: 'b', type: 'initial', sound: '[p]', word: '爸爸 bàba', plain: 'baba', note: 'папа', speak: '爸爸' },
    { u: 'p', l: '', name: 'p', type: 'initial', sound: '[pʰ]', word: '朋友 péngyou', plain: 'pengyou', note: 'друг', speak: '朋友' },
    { u: 'm', l: '', name: 'm', type: 'initial', sound: '[m]', word: '妈妈 māma', plain: 'mama', note: 'мама', speak: '妈妈' },
    { u: 'f', l: '', name: 'f', type: 'initial', sound: '[f]', word: '房子 fángzi', plain: 'fangzi', note: 'дом', speak: '房子' },
    { u: 'd', l: '', name: 'd', type: 'initial', sound: '[t]', word: '弟弟 dìdi', plain: 'didi', note: 'младший брат', speak: '弟弟' },
    { u: 't', l: '', name: 't', type: 'initial', sound: '[tʰ]', word: '他 tā', plain: 'ta', note: 'он', speak: '他' },
    { u: 'n', l: '', name: 'n', type: 'initial', sound: '[n]', word: '你 nǐ', plain: 'ni', note: 'ты', speak: '你' },
    { u: 'l', l: '', name: 'l', type: 'initial', sound: '[l]', word: '老师 lǎoshī', plain: 'laoshi', note: 'учитель', speak: '老师' },
    { u: 'g', l: '', name: 'g', type: 'initial', sound: '[k]', word: '哥哥 gēge', plain: 'gege', note: 'старший брат', speak: '哥哥' },
    { u: 'k', l: '', name: 'k', type: 'initial', sound: '[kʰ]', word: '咖啡 kāfēi', plain: 'kafei', note: 'кофе', speak: '咖啡' },
    { u: 'h', l: '', name: 'h', type: 'initial', sound: '[x]', word: '好 hǎo', plain: 'hao', note: 'хорошо', speak: '好' },
    { u: 'j', l: '', name: 'j', type: 'initial', sound: '[tɕ]', word: '姐姐 jiějie', plain: 'jiejie', note: 'старшая сестра', speak: '姐姐' },
    { u: 'q', l: '', name: 'q', type: 'initial', sound: '[tɕʰ]', word: '请 qǐng', plain: 'qing', note: 'пожалуйста', speak: '请' },
    { u: 'x', l: '', name: 'x', type: 'initial', sound: '[ɕ]', word: '谢谢 xièxie', plain: 'xiexie', note: 'спасибо', speak: '谢谢' },
    { u: 'zh', l: '', name: 'zh', type: 'initial', sound: '[ʈʂ]', word: '中国 Zhōngguó', plain: 'zhongguo', note: 'Китай', speak: '中国' },
    { u: 'ch', l: '', name: 'ch', type: 'initial', sound: '[ʈʂʰ]', word: '吃 chī', plain: 'chi', note: 'есть', speak: '吃' },
    { u: 'sh', l: '', name: 'sh', type: 'initial', sound: '[ʂ]', word: '是 shì', plain: 'shi', note: 'быть', speak: '是' },
    { u: 'r', l: '', name: 'r', type: 'initial', sound: '[ɻ]', word: '人 rén', plain: 'ren', note: 'человек', speak: '人' },
    { u: 'z', l: '', name: 'z', type: 'initial', sound: '[ts]', word: '再见 zàijiàn', plain: 'zaijian', note: 'до свидания', speak: '再见' },
    { u: 'c', l: '', name: 'c', type: 'initial', sound: '[tsʰ]', word: '菜 cài', plain: 'cai', note: 'блюдо', speak: '菜' },
    { u: 's', l: '', name: 's', type: 'initial', sound: '[s]', word: '三 sān', plain: 'san', note: 'три', speak: '三' },
    { u: 'ā', l: '', name: '1-й тон', type: 'tone', sound: '55 · высокий ровный', word: '妈妈 māma', plain: 'mama', note: 'мама', speak: '妈妈' },
    { u: 'á', l: '', name: '2-й тон', type: 'tone', sound: '35 · восходящий', word: '朋友 péngyou', plain: 'pengyou', note: 'друг', speak: '朋友' },
    { u: 'ǎ', l: '', name: '3-й тон', type: 'tone', sound: '214 · нисходяще-восходящий', word: '你好 nǐ hǎo', plain: 'nihao', note: 'привет', speak: '你好' },
    { u: 'à', l: '', name: '4-й тон', type: 'tone', sound: '51 · резко нисходящий', word: '谢谢 xièxie', plain: 'xiexie', note: 'спасибо', speak: '谢谢' },
    { u: 'ma', l: '', name: 'нейтральный', type: 'tone', sound: '0 · нейтральный', word: '你好吗 nǐ hǎo ma', plain: 'nihaoma', note: 'как дела?', speak: '你好吗' }
  ];

  const EXERCISES = {
    basics: {
      title: 'База',
      description: 'Тоны, пиньинь, приветствия и местоимения.',
      questions: [
        {
          type: 'choice',
          level: 'basic',
          topic: 'tones',
          question: `Какой тон в слоге «nǐ»?`,
          options: ['1-й', '2-й', '3-й', '4-й'],
          correct: 2,
          explanation: `nǐ 你 произносится третьим тоном — нисходяще-восходящим.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'pinyin',
          question: `С какого звука начинается слог «bà»?`,
          options: ['b', 'p', 'm', 'f'],
          correct: 0,
          explanation: `В слоге bà начальная инициаль — <b>b</b>: b + a.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'greetings',
          question: `Что значит 谢谢?`,
          options: ['спасибо', 'привет', 'пожалуйста', 'до свидания'],
          correct: 0,
          explanation: `谢谢 xièxie — «спасибо».`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'pronouns',
          question: `Какое слово значит «мы»?`,
          options: ['我们', '你们', '他们', '我'],
          correct: 0,
          explanation: `我们 wǒmen — «мы». 你们 — «вы», 他们 — «они».`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'greetings',
          question: `Что значит 你好吗?`,
          options: ['Как дела?', 'Спасибо', 'До свидания', 'Как тебя зовут?'],
          correct: 0,
          explanation: `你好吗? Nǐ hǎo ma? — «Как дела?» Буквально: «ты хорош?».`
        },
        {
          type: 'input',
          level: 'basic',
          topic: 'greetings',
          question: `Напишите пиньинь для 谢谢 без знаков тонов.`,
          placeholder: 'латиницей',
          answers: ['xiexie', 'xie xie', 'xièxie'],
          explanation: `谢谢 записывается как <b>xièxie</b>; без тонов — xiexie.`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'measure_words',
          question: `Выберите счётное слово: «одна книга» — 一 ___ 书.`,
          options: ['本', '个', '杯', '只'],
          correct: 0,
          explanation: `Для книг используется счётное слово <b>本 běn</b>: 一本书 yì běn shū.`
        },
        {
          type: 'choice',
          level: 'hard',
          topic: 'shi',
          question: `Выберите перевод: 我不是老师。`,
          options: ['Я не учитель.', 'Я учитель.', 'Ты не учитель.', 'Я не студент.'],
          correct: 0,
          explanation: `我 wǒ — я, 不是 bú shì — не являюсь, 老师 lǎoshī — учитель.`
        }
      ]
    },
    grammar: {
      title: 'Грамматика',
      description: '是, вопросы, отрицания, 的 и порядок слов.',
      questions: [
        {
          type: 'choice',
          level: 'basic',
          topic: 'shi',
          question: `Выберите правильную фразу: «Я студент».`,
          options: ['我是学生。', '我学生是。', '我是老师。', '我不是学生。'],
          correct: 0,
          explanation: `我是学生。Wǒ shì xuésheng. — «Я студент».`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'questions',
          question: `Выберите вопрос «Ты пьёшь чай?».`,
          options: ['你喝茶吗？', '你喝什么茶？', '你喝茶。', '你茶喝吗？'],
          correct: 0,
          explanation: `Общий вопрос: 你喝茶吗? Nǐ hē chá ma? Частица 吗 стоит в конце.`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'negation',
          question: `Выберите «Я не пью кофе».`,
          options: ['我不喝咖啡。', '我不喝咖啡吗？', '我没喝咖啡。', '我不咖啡喝。'],
          correct: 0,
          explanation: `我不喝咖啡。Wǒ bù hē kāfēi. — «Я не пью кофе». 不 отрицает обычное действие.`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'de',
          question: `Выберите «моя книга».`,
          options: ['我的书', '我书', '我的书吗', '书我的'],
          correct: 0,
          explanation: `Притяжательная частица 的 ставится между 我 и 书: 我的书.`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'questions',
          question: `Что значит 你叫什么名字？`,
          options: ['Как тебя зовут?', 'Сколько тебе лет?', 'Откуда ты?', 'Как дела?'],
          correct: 0,
          explanation: `你叫什么名字? Nǐ jiào shénme míngzi? — «Как тебя зовут?»`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'measure_words',
          question: `Выберите счётное слово: «две чашки чая» — 两 ___ 茶.`,
          options: ['杯', '本', '个', '只'],
          correct: 0,
          explanation: `Для чашек используется <b>杯 bēi</b>: 两杯茶 liǎng bēi chá.`
        },
        {
          type: 'choice',
          level: 'hard',
          topic: 'word_order',
          question: `Выберите правильный порядок: «Я сегодня пью чай».`,
          options: ['我今天喝茶。', '我喝茶今天。', '今天我茶喝。', '我茶今天喝。'],
          correct: 0,
          explanation: `Схема: подлежащее + время + глагол + дополнение: 我今天喝茶。`
        },
        {
          type: 'input',
          level: 'hard',
          topic: 'you',
          question: `Вставьте отрицание: «У меня нет денег» — 我 ___ 钱.`,
          placeholder: 'отрицание',
          answers: ['没有', '没', 'meiyou', 'méiyǒu'],
          explanation: `Наличие отрицается с 没有: 我没有钱。Wǒ méiyǒu qián.`
        }
      ]
    },
    vocabulary: {
      title: 'Лексика',
      description: 'Числа, чай, вежливые фразы и повседневные слова.',
      questions: [
        {
          type: 'choice',
          level: 'basic',
          topic: 'numbers',
          question: `Что значит 三?`,
          options: ['три', 'два', 'пять', 'десять'],
          correct: 0,
          explanation: `三 sān — «три».`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'vocabulary',
          question: `Что значит 茶?`,
          options: ['чай', 'кофе', 'вода', 'рис'],
          correct: 0,
          explanation: `茶 chá — «чай».`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'vocabulary',
          question: `Выберите перевод 朋友.`,
          options: ['друг', 'семья', 'учитель', 'студент'],
          correct: 0,
          explanation: `朋友 péngyou — «друг».`
        },
        {
          type: 'choice',
          level: 'basic',
          topic: 'greetings',
          question: `Что значит 再见?`,
          options: ['до свидания', 'привет', 'спасибо', 'извините'],
          correct: 0,
          explanation: `再见 zàijiàn — «до свидания».`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'phrases',
          question: `Выберите перевод «Сколько стоит?».`,
          options: ['多少钱？', '你叫什么名字？', '你在哪里？', '这是什么？'],
          correct: 0,
          explanation: `多少钱? Duōshao qián? — «Сколько стоит / сколько денег?»`
        },
        {
          type: 'input',
          level: 'medium',
          topic: 'vocabulary',
          question: `Напишите пиньинь для 中国 без знаков тонов.`,
          placeholder: 'латиницей',
          answers: ['zhongguo', 'zhong guo', 'zhōngguó'],
          explanation: `中国 — Zhōngguó, без тонов: zhongguo.`
        },
        {
          type: 'choice',
          level: 'medium',
          topic: 'phrases',
          question: `Как сказать «Я хочу чай»?`,
          options: ['我想喝茶。', '我想喝咖啡。', '我不喝茶。', '你喝茶吗？'],
          correct: 0,
          explanation: `想 xiǎng — хотеть, 喝茶 hē chá — пить чай: 我想喝茶。`
        },
        {
          type: 'choice',
          level: 'hard',
          topic: 'phrases',
          question: `Выберите правильный перевод: 对不起，我不知道。`,
          options: ['Извините, я не знаю.', 'Спасибо, я знаю.', 'Извините, я знаю.', 'Пожалуйста, я не знаю.'],
          correct: 0,
          explanation: `对不起 — извините, 我不知道 — я не знаю.`
        }
      ]
    }
  };

  const WORDS = [
    { word: '你好', plain: 'nihao', transcription: 'nǐ hǎo', pos: 'фраза', meaning: 'привет', example: '你好！Nǐ hǎo! — Привет!' },
    { word: '谢谢', plain: 'xiexie', transcription: 'xièxie', pos: 'фраза', meaning: 'спасибо', example: '谢谢你。Xièxie nǐ. — Спасибо тебе.' },
    { word: '请', plain: 'qing', transcription: 'qǐng', pos: 'фраза', meaning: 'пожалуйста (при просьбе)', example: '请进。Qǐng jìn. — Входите, пожалуйста.' },
    { word: '对不起', plain: 'duibuqi', transcription: 'duìbuqǐ', pos: 'фраза', meaning: 'извините', example: '对不起，我迟到了。Duìbuqǐ, wǒ chídào le. — Извините, я опоздал.' },
    { word: '再见', plain: 'zaijian', transcription: 'zàijiàn', pos: 'фраза', meaning: 'до свидания', example: '明天见，再见！Míngtiān jiàn, zàijiàn! — До завтра, до свидания!' },
    { word: '我', plain: 'wo', transcription: 'wǒ', pos: 'мест.', meaning: 'я', example: '我叫尼基塔。Wǒ jiào Níkǎtǎ. — Меня зовут Никита.' },
    { word: '你', plain: 'ni', transcription: 'nǐ', pos: 'мест.', meaning: 'ты', example: '你好吗？Nǐ hǎo ma? — Как дела?' },
    { word: '他', plain: 'ta', transcription: 'tā', pos: 'мест.', meaning: 'он', example: '他是老师。Tā shì lǎoshī. — Он учитель.' },
    { word: '她', plain: 'ta', transcription: 'tā', pos: 'мест.', meaning: 'она', example: '她叫安娜。Tā jiào Ānnà. — Её зовут Анна.' },
    { word: '我们', plain: 'women', transcription: 'wǒmen', pos: 'мест.', meaning: 'мы', example: '我们学习汉语。Wǒmen xuéxí Hànyǔ. — Мы изучаем китайский.' },
    { word: '人', plain: 'ren', transcription: 'rén', pos: 'сущ.', meaning: 'человек', example: '他是一个好人。Tā shì yí ge hǎo rén. — Он хороший человек.' },
    { word: '朋友', plain: 'pengyou', transcription: 'péngyou', pos: 'сущ.', meaning: 'друг', example: '他是我的朋友。Tā shì wǒ de péngyou. — Он мой друг.' },
    { word: '老师', plain: 'laoshi', transcription: 'lǎoshī', pos: 'сущ.', meaning: 'учитель', example: '老师，您好！Lǎoshī, nín hǎo! — Здравствуйте, учитель!' },
    { word: '学生', plain: 'xuesheng', transcription: 'xuésheng', pos: 'сущ.', meaning: 'студент, ученик', example: '我是学生。Wǒ shì xuésheng. — Я студент.' },
    { word: '名字', plain: 'mingzi', transcription: 'míngzi', pos: 'сущ.', meaning: 'имя', example: '你叫什么名字？Nǐ jiào shénme míngzi? — Как тебя зовут?' },
    { word: '中国', plain: 'zhongguo', transcription: 'Zhōngguó', pos: 'сущ.', meaning: 'Китай', example: '我想去中国。Wǒ xiǎng qù Zhōngguó. — Я хочу поехать в Китай.' },
    { word: '汉语', plain: 'hanyu', transcription: 'Hànyǔ', pos: 'сущ.', meaning: 'китайский язык', example: '我在学习汉语。Wǒ zài xuéxí Hànyǔ. — Я изучаю китайский.' },
    { word: '茶', plain: 'cha', transcription: 'chá', pos: 'сущ.', meaning: 'чай', example: '我喜欢喝茶。Wǒ xǐhuan hē chá. — Я люблю пить чай.' },
    { word: '咖啡', plain: 'kafei', transcription: 'kāfēi', pos: 'сущ.', meaning: 'кофе', example: '你要咖啡吗？Nǐ yào kāfēi ma? — Ты хочешь кофе?' },
    { word: '水', plain: 'shui', transcription: 'shuǐ', pos: 'сущ.', meaning: 'вода', example: '请给我一杯水。Qǐng gěi wǒ yì bēi shuǐ. — Дайте мне стакан воды.' },
    { word: '米饭', plain: 'mifan', transcription: 'mǐfàn', pos: 'сущ.', meaning: 'рис (варёный)', example: '我吃米饭。Wǒ chī mǐfàn. — Я ем рис.' },
    { word: '菜', plain: 'cai', transcription: 'cài', pos: 'сущ.', meaning: 'блюдо, еда', example: '这个菜很好吃。Zhège cài hěn hǎochī. — Это блюдо очень вкусное.' },
    { word: '吃', plain: 'chi', transcription: 'chī', pos: 'глаг.', meaning: 'есть, принимать пищу', example: '你吃饭了吗？Nǐ chīfàn le ma? — Ты поел?' },
    { word: '喝', plain: 'he', transcription: 'hē', pos: 'глаг.', meaning: 'пить', example: '你喝什么？Nǐ hē shénme? — Что ты пьёшь?' },
    { word: '去', plain: 'qu', transcription: 'qù', pos: 'глаг.', meaning: 'идти, ехать', example: '我去学校。Wǒ qù xuéxiào. — Я иду в школу.' },
    { word: '来', plain: 'lai', transcription: 'lái', pos: 'глаг.', meaning: 'приходить', example: '请来这里。Qǐng lái zhèlǐ. — Иди сюда, пожалуйста.' },
    { word: '看', plain: 'kan', transcription: 'kàn', pos: 'глаг.', meaning: 'смотреть, читать', example: '我看书。Wǒ kàn shū. — Я читаю книгу.' },
    { word: '书', plain: 'shu', transcription: 'shū', pos: 'сущ.', meaning: 'книга', example: '这是我的书。Zhè shì wǒ de shū. — Это моя книга.' },
    { word: '学校', plain: 'xuexiao', transcription: 'xuéxiào', pos: 'сущ.', meaning: 'школа', example: '学校很大。Xuéxiào hěn dà. — Школа большая.' },
    { word: '家', plain: 'jia', transcription: 'jiā', pos: 'сущ.', meaning: 'дом, семья', example: '我回家。Wǒ huí jiā. — Я иду домой.' },
    { word: '今天', plain: 'jintian', transcription: 'jīntiān', pos: 'сущ.', meaning: 'сегодня', example: '今天很热。Jīntiān hěn rè. — Сегодня жарко.' },
    { word: '明天', plain: 'mingtian', transcription: 'míngtiān', pos: 'сущ.', meaning: 'завтра', example: '明天见！Míngtiān jiàn! — До завтра!' },
    { word: '现在', plain: 'xianzai', transcription: 'xiànzài', pos: 'сущ.', meaning: 'сейчас', example: '现在几点？Xiànzài jǐ diǎn? — Который час?' },
    { word: '一', plain: 'yi', transcription: 'yī', pos: 'числ.', meaning: 'один', example: '我有一个哥哥。Wǒ yǒu yí ge gēge. — У меня есть старший брат.' },
    { word: '二', plain: 'er', transcription: 'èr', pos: 'числ.', meaning: 'два', example: '二加三等于五。Èr jiā sān děngyú wǔ. — Два плюс три равно пяти.' },
    { word: '两', plain: 'liang', transcription: 'liǎng', pos: 'числ.', meaning: 'два (с счётным словом)', example: '我有两本书。Wǒ yǒu liǎng běn shū. — У меня две книги.' },
    { word: '三', plain: 'san', transcription: 'sān', pos: 'числ.', meaning: 'три', example: '这里有三个学生。Zhèlǐ yǒu sān ge xuésheng. — Здесь три студента.' },
    { word: '十', plain: 'shi', transcription: 'shí', pos: 'числ.', meaning: 'десять', example: '十块钱。Shí kuài qián. — Десять юаней.' },
    { word: '大', plain: 'da', transcription: 'dà', pos: 'прил.', meaning: 'большой', example: '这个城市很大。Zhège chéngshì hěn dà. — Этот город большой.' },
    { word: '小', plain: 'xiao', transcription: 'xiǎo', pos: 'прил.', meaning: 'маленький', example: '我的房间很小。Wǒ de fángjiān hěn xiǎo. — Моя комната маленькая.' },
    { word: '好', plain: 'hao', transcription: 'hǎo', pos: 'прил.', meaning: 'хороший, хорошо', example: '我很好。Wǒ hěn hǎo. — У меня всё хорошо.' },
    { word: '喜欢', plain: 'xihuan', transcription: 'xǐhuan', pos: 'глаг.', meaning: 'нравиться, любить', example: '我喜欢中国菜。Wǒ xǐhuan Zhōngguó cài. — Мне нравится китайская кухня.' },
    { word: '想', plain: 'xiang', transcription: 'xiǎng', pos: 'глаг.', meaning: 'хотеть', example: '我想喝茶。Wǒ xiǎng hē chá. — Я хочу чай.' },
    { word: '会', plain: 'hui', transcription: 'huì', pos: 'глаг.', meaning: 'уметь', example: '我会说汉语。Wǒ huì shuō Hànyǔ. — Я умею говорить по-китайски.' }
  ];

  const LEVELS = {
    basic: 'Базовый',
    medium: 'Средний',
    hard: 'Сложный'
  };

  const TOPICS = {
    tones: { label: 'Тоны', hint: 'Повторите четыре тона и нейтральный: тон меняет значение слова.' },
    pinyin: { label: 'Пиньинь', hint: 'Повторите инициали и финали, знаки тонов и правила чтения.' },
    pronouns: { label: 'Личные местоимения', hint: 'Запомните 我, 你, 他, 她 и формы с 们.' },
    greetings: { label: 'Приветствия', hint: 'Повторите 你好, 谢谢, 对不起, 再见 и другие формулы вежливости.' },
    measure_words: { label: 'Счётные слова', hint: 'Запомните 个, 本, 杯 и правило 两 вместо 二 перед счётным словом.' },
    shi: { label: 'Глагол 是', hint: '是 связывает существительные; с прилагательными используется 很.' },
    questions: { label: 'Вопросы', hint: 'Общий вопрос — 吗 в конце; вопросительные слова заменяют неизвестную часть.' },
    negation: { label: 'Отрицания', hint: '不 для обычных действий, 没(有) для отсутствия и прошлого.' },
    de: { label: 'Частица 的', hint: '的 ставится между определением и существительным.' },
    word_order: { label: 'Порядок слов', hint: 'Подлежащее + время + глагол + дополнение.' },
    numbers: { label: 'Числа', hint: 'Повторите 一–十, десятки и особенности 两.' },
    you: { label: '有 и 在', hint: '有 — наличие, 在 — местонахождение; отрицание наличия — 没有.' },
    vocabulary: { label: 'Базовая лексика', hint: 'Повторяйте слова по темам и составляйте с ними короткие фразы.' },
    phrases: { label: 'Полезные фразы', hint: 'Повторите вежливые фразы и конструкции для простого разговора.' }
  };

  StudyHub.data.chinese = {
    id: 'chinese',
    title: 'Китайский язык',
    speechLang: 'zh-CN',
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
    topics: TOPICS,
    showLetterSpeech: false
  };
})();
