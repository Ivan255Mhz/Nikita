'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};

  StudyHub.subjects = [
    {
      id: 'russian',
      title: 'Русский язык',
      shortTitle: 'Русский язык',
      kicker: 'Язык · 1 предмет доступен',
      description: 'Правила без зубрёжки, упражнения с проверкой, словарные слова и алфавит.',
      icon: 'Аа',
      tone: 'clay',
      status: 'active',
      href: 'subjects/russian/',
      meta: ['21 правило', '20 заданий', '76 слов', '33 буквы'],
      sets: [
        { id: 'orthography', title: 'Орфография' },
        { id: 'punctuation', title: 'Пунктуация' },
        { id: 'stress', title: 'Ударение' }
      ]
    },
    {
      id: 'languages',
      title: 'Языки',
      shortTitle: 'Языки',
      description: 'Выбор языка и стран с флагами — первый шаг к занятиям.',
      icon: 'Яз',
      tone: 'blue',
      status: 'preview',
      href: 'subjects/languages/',
      note: 'Выбор языка'
    },
    {
      id: 'math',
      title: 'Математика',
      shortTitle: 'Математика',
      description: 'Счёт, алгебра, геометрия и пошаговые решения задач.',
      icon: '∑',
      tone: 'green',
      status: 'planned',
      note: 'В планах'
    },
    {
      id: 'biology',
      title: 'Биология',
      shortTitle: 'Биология',
      description: 'Клетки, растения, животные, человек и экология.',
      icon: 'Био',
      tone: 'teal',
      status: 'planned',
      note: 'В планах'
    },
    {
      id: 'english',
      title: 'Английский язык',
      shortTitle: 'Английский',
      description: 'Правила, упражнения, словарь с транскрипцией и алфавит.',
      icon: 'En',
      tone: 'amber',
      status: 'preview',
      href: 'subjects/english/',
      note: 'Курс доступен'
    },
    {
      id: 'chemistry',
      title: 'Химия',
      shortTitle: 'Химия',
      description: 'Элементы, вещества, растворы и химические реакции.',
      icon: 'Хм',
      tone: 'violet',
      status: 'planned',
      note: 'В планах'
    },
    {
      id: 'informatics',
      title: 'Информационные технологии',
      shortTitle: 'IT',
      description: 'Устройства, сети, алгоритмы и цифровая безопасность.',
      icon: 'IT',
      tone: 'rose',
      status: 'planned',
      note: 'В планах'
    }
  ];
})();
