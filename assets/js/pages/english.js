'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  const {
    $,
    $$,
    plural,
    normalizeText,
    escapeAttr,
    percent,
    formatDate,
    formatNumber
  } = StudyHub.utils;

  const DATA = StudyHub.data.english;
  const LETTER_TYPES = DATA.letterTypes;
  const SPEECH_LANG = DATA.speechLang || 'en-US';
  const ALPHABET = DATA.alphabet;
  const EXERCISES = DATA.exercises;
  const WORDS = DATA.words;
  const LEVELS = DATA.levels;
  const TOPICS = DATA.topics;
  const RULES = DATA.rules || [];
  const SUBJECT_ID = 'english';

  const store = StudyHub.store;

  if (store && store.touchSubject) store.touchSubject(SUBJECT_ID);

  /* ---------- Правила ---------- */

  function ruleMarkup(rule) {
    return '<details class="rule" data-category="' + escapeAttr(rule.category) + '">' +
      '<summary>' +
        '<span class="rule-summary">' +
          '<span class="rule-cat">' + escapeAttr(rule.categoryLabel) + '</span>' +
          '<span class="rule-title">' + escapeAttr(rule.title) + '</span>' +
        '</span>' +
        '<span class="rule-toggle" aria-hidden="true"></span>' +
      '</summary>' +
      '<div class="rule-body">' +
        rule.body +
        '<ul class="rule-examples">' +
          rule.examples.map((example) => '<li>' + example + '</li>').join('') +
        '</ul>' +
        '<p class="rule-tip">' + rule.tip + '</p>' +
      '</div>' +
    '</details>';
  }

  function renderRules() {
    const grid = $('#rulesGrid');
    if (!grid) return;
    grid.innerHTML = RULES.map(ruleMarkup).join('');
  }

  renderRules();

  /* ---------- Общие счётчики ---------- */

  const totalQuestions = Object.values(EXERCISES).reduce((sum, set) => sum + set.questions.length, 0);
  const statRules = $('[data-stat="rules"]');
  const statExercises = $('[data-stat="exercises"]');
  const statWords = $('[data-stat="words"]');

  if (statRules) statRules.textContent = String($$('.rule').length);
  if (statExercises) statExercises.textContent = String(totalQuestions);
  if (statWords) statWords.textContent = String(WORDS.length);

  /* ---------- Фильтр правил ---------- */

  const ruleCards = $$('.rule');
  const ruleFilterButtons = $$('#rulesFilters .chip');

  ruleFilterButtons.forEach((button) => {
    const filter = button.dataset.filter;
    const count = filter === 'all'
      ? ruleCards.length
      : ruleCards.filter((card) => card.dataset.category === filter).length;
    const countEl = $('.chip-count', button);
    if (countEl) countEl.textContent = String(count);

    button.addEventListener('click', () => {
      ruleFilterButtons.forEach((btn) => btn.classList.toggle('is-active', btn === button));
      ruleCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
      });
    });
  });

  /* ---------- Упражнения ---------- */

  const quizCard = $('#quizCard');
  const quizPanel = $('#quizPanel');
  const setButtons = $$('#setList .set-btn');
  const levelButtons = $$('#difficultyOptions [data-level]');
  const difficultyValue = $('#difficultyValue');
  const difficultyNote = $('#difficultyNote');
  const QUESTION_KEYS = ['А', 'Б', 'В', 'Г'];
  let quizInView = false;

  function validLevel(level) {
    return level === 'all' || Object.prototype.hasOwnProperty.call(LEVELS, level);
  }

  const storedLevel = store && store.getCourseDifficulty
    ? store.getCourseDifficulty(SUBJECT_ID, 'all')
    : 'all';

  const quizState = {
    setKey: 'basics',
    difficulty: validLevel(storedLevel) ? storedLevel : 'all',
    index: 0,
    score: 0,
    checked: false,
    selected: null,
    userValue: '',
    answers: [],
    results: {},
    sessionSaved: false
  };

  function currentExercise() {
    return EXERCISES[quizState.setKey];
  }

  function activeQuestions(set) {
    const source = set || currentExercise();
    if (quizState.difficulty === 'all') return source.questions;
    const filtered = source.questions.filter((question) => question.level === quizState.difficulty);
    return filtered.length ? filtered : source.questions;
  }

  function updateSetButtons() {
    setButtons.forEach((button) => {
      const key = button.dataset.set;
      const set = EXERCISES[key];
      const active = key === quizState.setKey;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
      const small = $('.set-text small', button);
      if (small) {
        small.textContent = set.questions.length + ' ' +
          plural(set.questions.length, ['задание', 'задания', 'заданий']);
      }
      const badge = $('.set-badge', button);
      if (badge) {
        const result = quizState.results[key];
        badge.textContent = result ? result.score + '/' + result.total : '';
        badge.classList.remove('is-good', 'is-mid', 'is-low');
        if (result) {
          const value = percent(result.score, result.total);
          badge.classList.add(value >= 80 ? 'is-good' : value >= 60 ? 'is-mid' : 'is-low');
        }
      }
    });
  }

  function updateLevelControls() {
    levelButtons.forEach((button) => {
      const active = button.dataset.level === quizState.difficulty;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    if (difficultyValue) {
      difficultyValue.textContent = quizState.difficulty === 'all'
        ? 'Все уровни'
        : LEVELS[quizState.difficulty] + ' уровень';
    }

    if (difficultyNote) {
      const questions = activeQuestions();
      const label = quizState.difficulty === 'all'
        ? 'все уровни сложности'
        : LEVELS[quizState.difficulty].toLowerCase() + ' уровень';
      difficultyNote.textContent = questions.length + ' ' +
        plural(questions.length, ['задание', 'задания', 'заданий']) + ' · ' + label + '.';
    }
  }

  function renderQuiz() {
    if (!quizCard) return;
    const set = currentExercise();
    const questions = activeQuestions(set);
    const total = questions.length;

    if (quizState.index >= total) {
      renderResults();
      return;
    }

    const q = questions[quizState.index];
    const answer = quizState.answers[quizState.index];
    const isAnswered = Boolean(answer && quizState.checked);
    const progressValue = quizState.index + (isAnswered ? 1 : 0);
    const progressPercent = Math.round((progressValue / total) * 100);
    const isLast = quizState.index === total - 1;
    const levelLabel = LEVELS[q.level] || '';

    let answerMarkup = '';
    let hintText = '';

    if (q.type === 'choice') {
      hintText = 'Можно отвечать клавишами 1–4';
      const options = q.options.map((option, index) => {
        let stateClass = '';
        if (isAnswered) {
          if (index === q.correct) stateClass = ' is-correct';
          else if (index === quizState.selected) stateClass = ' is-wrong';
          else stateClass = ' is-muted';
        }
        return '<button type="button" class="option' + stateClass + '" data-index="' + index + '"' +
          (isAnswered ? ' aria-disabled="true"' : '') + '>' +
          '<span class="option-key">' + QUESTION_KEYS[index] + '</span>' +
          '<span class="option-text">' + option + '</span>' +
          '<span class="option-mark" aria-hidden="true"></span>' +
          '</button>';
      }).join('');

      answerMarkup = '<div class="options" role="group" aria-labelledby="questionTitle">' + options + '</div>';
    } else {
      hintText = 'Введите ответ и нажмите Enter';
      answerMarkup = '<form class="answer-form' + (isAnswered ? (answer.correct ? ' is-correct' : ' is-wrong') : '') +
        '" id="answerForm" novalidate>' +
        '<label class="visually-hidden" for="answerInput">Ваш ответ</label>' +
        '<input class="answer-input" id="answerInput" name="answer" type="text" placeholder="' +
        escapeAttr(q.placeholder || 'Введите ответ') + '" autocomplete="off" value="' +
        escapeAttr(quizState.userValue) + '"' + (isAnswered ? ' disabled' : '') + '>' +
        (isAnswered ? '' : '<button type="submit" class="btn btn-soft">Проверить</button>') +
        '</form>';
    }

    const feedback = isAnswered
      ? '<div class="feedback ' + (answer.correct ? 'is-correct' : 'is-wrong') + '" id="quizFeedback" aria-live="polite">' +
        '<strong>' + (answer.correct ? 'Верно!' : 'Не совсем') + '</strong>' +
        '<p>' + q.explanation + '</p></div>'
      : '<div class="feedback" id="quizFeedback" aria-live="polite"></div>';

    quizCard.innerHTML =
      '<div class="quiz-inner">' +
        '<div class="quiz-head">' +
          '<span class="quiz-tag">' + set.title + '</span>' +
          (quizState.difficulty !== 'all' ? '<span class="quiz-level">Уровень: ' + escapeAttr(levelLabel).toLowerCase() + '</span>' : '') +
          '<span class="quiz-score"><strong>' + quizState.score + '</strong> / ' + total + ' верных</span>' +
        '</div>' +
        '<div class="quiz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total +
          '" aria-valuenow="' + progressValue + '" aria-label="Прогресс упражнения">' +
          '<span style="width:' + progressPercent + '%"></span>' +
        '</div>' +
        '<div class="question">' +
          '<p class="q-meta">Вопрос ' + (quizState.index + 1) + ' из ' + total + '</p>' +
          '<h3 class="q-text" id="questionTitle">' + q.question + '</h3>' +
          answerMarkup +
          feedback +
          '<div class="quiz-actions">' +
            '<span class="key-hint">' + hintText + '</span>' +
            '<button type="button" class="btn btn-primary next-btn"' + (isAnswered ? '' : ' hidden') + '>' +
              (isLast ? 'Показать результат' : 'Следующий вопрос') +
              ' <span aria-hidden="true">→</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (!isAnswered) {
      if (q.type === 'choice') {
        $$('.option', quizCard).forEach((option) => {
          option.addEventListener('click', () => chooseOption(Number(option.dataset.index)));
        });
      } else {
        const form = $('#answerForm', quizCard);
        if (form) form.addEventListener('submit', checkInputAnswer);
      }
    }

    const nextButton = $('.next-btn', quizCard);
    if (nextButton) nextButton.addEventListener('click', nextQuestion);
  }

  function recordAnswer(question, correct) {
    if (!store || !store.recordAnswer) return;
    store.recordAnswer(SUBJECT_ID, {
      set: quizState.setKey,
      topic: question.topic || '',
      correct
    });
  }

  function chooseOption(index) {
    if (quizState.checked) return;
    const question = activeQuestions()[quizState.index];
    const correct = index === question.correct;
    quizState.checked = true;
    quizState.selected = index;
    quizState.userValue = question.options[index];
    quizState.answers[quizState.index] = { correct, given: question.options[index] };
    if (correct) quizState.score += 1;
    recordAnswer(question, correct);
    renderQuiz();
    const next = $('.next-btn', quizCard);
    if (next) next.focus({ preventScroll: true });
  }

  function checkInputAnswer(event) {
    event.preventDefault();
    if (quizState.checked) return;
    const input = $('#answerInput', quizCard);
    if (!input) return;
    const raw = input.value.trim();
    if (!raw) {
      input.focus();
      return;
    }
    const question = activeQuestions()[quizState.index];
    const correct = question.answers.some((answer) => normalizeText(answer) === normalizeText(raw));
    quizState.checked = true;
    quizState.selected = null;
    quizState.userValue = raw;
    quizState.answers[quizState.index] = { correct, given: raw };
    if (correct) quizState.score += 1;
    recordAnswer(question, correct);
    renderQuiz();
    const next = $('.next-btn', quizCard);
    if (next) next.focus({ preventScroll: true });
  }

  function nextQuestion() {
    if (!quizState.checked) return;
    quizState.index += 1;
    quizState.checked = false;
    quizState.selected = null;
    quizState.userValue = '';
    renderQuiz();
  }

  function resetQuiz(clearResult) {
    if (clearResult) delete quizState.results[quizState.setKey];
    quizState.index = 0;
    quizState.score = 0;
    quizState.checked = false;
    quizState.selected = null;
    quizState.userValue = '';
    quizState.answers = [];
    quizState.sessionSaved = false;
    updateSetButtons();
    renderQuiz();
  }

  function resultMessage(percent) {
    if (percent === 100) {
      return { title: 'Безупречно!', text: 'Вы отлично знаете тему. Так держать!' };
    }
    if (percent >= 80) {
      return { title: 'Отличный результат!', text: 'Совсем немного не хватило до идеала. Продолжайте в том же духе.' };
    }
    if (percent >= 60) {
      return { title: 'Хороший результат!', text: 'Основа уже есть. Повторите правила и попробуйте ещё раз — будет ещё лучше.' };
    }
    return { title: 'Есть над чем поработать', text: 'Не расстраивайтесь: вернитесь к правилам, разберите ошибки и попробуйте снова.' };
  }

  function recordSession(set, total, value) {
    if (!store || !store.recordSession || quizState.sessionSaved) return;
    store.recordSession(SUBJECT_ID, {
      set: quizState.setKey,
      level: quizState.difficulty,
      correct: quizState.score,
      total,
      percent: value
    });
    quizState.sessionSaved = true;
  }

  function renderResults() {
    const set = currentExercise();
    const questions = activeQuestions(set);
    const total = questions.length;
    const value = percent(quizState.score, total);
    const message = resultMessage(value);
    quizState.results[quizState.setKey] = { score: quizState.score, total, percent: value };
    recordSession(set, total, value);
    updateSetButtons();

    const wrong = questions
      .map((question, index) => ({ question, answer: quizState.answers[index] }))
      .filter((item) => item.answer && !item.answer.correct);

    let reviewMarkup = '';
    if (wrong.length) {
      const items = wrong.map((item) => {
        const q = item.question;
        const right = q.type === 'choice' ? q.options[q.correct] : q.answers[0];
        return '<li>' +
          '<p class="review-q">' + q.question + '</p>' +
          '<p class="review-a"><span>Правильный ответ:</span> <b>' + right + '</b></p>' +
          '<p class="review-explain">' + q.explanation + '</p>' +
          '</li>';
      }).join('');
      reviewMarkup = '<details class="result-review">' +
        '<summary>Разбор ошибок <span>' + wrong.length + '</span></summary>' +
        '<ol class="review-list">' + items + '</ol>' +
        '</details>';
    } else {
      reviewMarkup = '<div class="result-perfect">Ни одной ошибки — прекрасная работа!</div>';
    }

    quizCard.innerHTML =
      '<div class="quiz-inner result">' +
        '<div class="quiz-head">' +
          '<span class="quiz-tag">Результат · ' + set.title + '</span>' +
          '<span class="quiz-score"><strong>' + quizState.score + '</strong> / ' + total + '</span>' +
        '</div>' +
        '<div class="result-main">' +
          '<div class="result-ring" style="--value:' + value + '">' +
            '<div><strong>' + value + '%</strong><span>верно</span></div>' +
          '</div>' +
          '<div class="result-copy">' +
            '<p class="q-meta">Упражнение завершено</p>' +
            '<h3>' + message.title + '</h3>' +
            '<p>' + message.text + ' Верных ответов: ' + quizState.score + ' из ' + total + '.</p>' +
            '<div class="result-actions">' +
              '<button class="btn btn-primary" type="button" id="retryBtn">Пройти ещё раз</button>' +
              '<a class="btn btn-ghost" href="#rules">Повторить правила</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        reviewMarkup +
      '</div>';

    const retry = $('#retryBtn', quizCard);
    if (retry) retry.addEventListener('click', () => resetQuiz(true));
  }

  setButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.set;
      if (key === quizState.setKey) return;
      quizState.setKey = key;
      quizState.index = 0;
      quizState.score = 0;
      quizState.checked = false;
      quizState.selected = null;
      quizState.userValue = '';
      quizState.answers = [];
      quizState.sessionSaved = false;
      updateSetButtons();
      updateLevelControls();
      renderQuiz();
    });
  });

  levelButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const level = button.dataset.level;
      if (!validLevel(level) || level === quizState.difficulty) return;
      quizState.difficulty = level;
      if (store && store.setCourseDifficulty) store.setCourseDifficulty(SUBJECT_ID, level);
      delete quizState.results[quizState.setKey];
      quizState.index = 0;
      quizState.score = 0;
      quizState.checked = false;
      quizState.selected = null;
      quizState.userValue = '';
      quizState.answers = [];
      quizState.sessionSaved = false;
      updateSetButtons();
      updateLevelControls();
      renderQuiz();
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { quizInView = entry.isIntersecting; });
    }, { threshold: 0.22 });
    const section = $('#exercises');
    if (section) observer.observe(section);
  } else {
    quizInView = true;
  }

  document.addEventListener('keydown', (event) => {
    if (!quizInView || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) return;
    if (quizState.index >= activeQuestions().length) return;

    if (!quizState.checked && /^[1-4]$/.test(event.key)) {
      const option = $$('.option', quizCard)[Number(event.key) - 1];
      if (option) {
        event.preventDefault();
        option.click();
      }
    } else if (quizState.checked && event.key === 'Enter') {
      const next = $('.next-btn', quizCard);
      if (next && !next.hidden) {
        event.preventDefault();
        next.click();
      }
    }
  });

  updateSetButtons();
  updateLevelControls();
  renderQuiz();

  /* ---------- Статистика ---------- */

  const accuracyRing = $('#accuracyRing');
  const accuracyValue = $('#accuracyValue');
  const overallMeta = $('#overallMeta');
  const setStatsList = $('#setStats');
  const weakTopicsList = $('#weakTopics');
  const recentSessionsList = $('#recentSessions');
  const resetProgress = $('#resetProgress');

  function setLabel(key) {
    const item = EXERCISES[key];
    return item ? item.title : key;
  }

  function levelLabel(key) {
    if (key === 'all') return 'все уровни';
    return LEVELS[key] ? LEVELS[key].toLowerCase() + ' уровень' : key;
  }

  function renderProgress() {
    const stats = store.getSubject(SUBJECT_ID);
    const answered = stats.totals.answered;
    const value = percent(stats.totals.correct, answered);

    if (accuracyRing) accuracyRing.style.setProperty('--value', String(value));
    if (accuracyValue) accuracyValue.textContent = answered ? value + '%' : '—';
    if (overallMeta) {
      overallMeta.textContent = answered
        ? stats.totals.correct + ' из ' + answered + ' ответов верно · ' +
          stats.totals.sessions + ' ' + plural(stats.totals.sessions, ['тренировка', 'тренировки', 'тренировок'])
        : 'Пока нет ответов. Пройдите первое упражнение.';
    }

    if (setStatsList) {
      setStatsList.innerHTML = Object.keys(EXERCISES).map((key) => {
        const set = EXERCISES[key];
        const row = stats.bySet[key] || { answered: 0, correct: 0 };
        const setAccuracy = percent(row.correct, row.answered);
        return '<li>' +
          '<div class="set-stat-top"><span>' + escapeAttr(set.title) + '</span><strong>' +
            (row.answered ? setAccuracy + '%' : '—') + '</strong></div>' +
          '<span class="set-bar"><i style="width:' + setAccuracy + '%"></i></span>' +
          '<small>' + row.answered + ' ' +
            plural(row.answered, ['ответ', 'ответа', 'ответов']) + ' · лучший ' +
            (row.bestPercent ? row.bestPercent + '%' : '—') + '</small>' +
          '</li>';
      }).join('');
    }

    if (weakTopicsList) {
      const entries = Object.keys(stats.topics).map((topicId) => {
        const row = stats.topics[topicId];
        const topic = TOPICS[topicId] || { label: topicId, hint: '' };
        return {
          id: topicId,
          label: topic.label,
          hint: topic.hint,
          answered: row.answered,
          correct: row.correct,
          accuracy: percent(row.correct, row.answered)
        };
      });
      entries.sort((a, b) => a.accuracy - b.accuracy || b.answered - a.answered);

      const weak = entries.filter((item) => item.answered > 0 && item.accuracy < 75).slice(0, 3);
      if (!answered) {
        weakTopicsList.innerHTML = '<li class="is-empty">Появится после первых ответов.</li>';
      } else if (!weak.length) {
        weakTopicsList.innerHTML = '<li class="is-empty">Слабых тем не обнаружено — продолжайте в том же духе.</li>';
      } else {
        weakTopicsList.innerHTML = weak.map((item) =>
          '<li>' +
            '<div class="weak-top">' +
              '<strong>' + escapeAttr(item.label) + '</strong>' +
              '<span>' + item.correct + '/' + item.answered + ' · ' + item.accuracy + '%</span>' +
            '</div>' +
            '<p>' + escapeAttr(item.hint) + '</p>' +
          '</li>'
        ).join('');
      }
    }

    if (recentSessionsList) {
      const recent = stats.sessions.slice(0, 4);
      if (!recent.length) {
        recentSessionsList.innerHTML = '<li class="is-empty">Занятий ещё не было.</li>';
      } else {
        recentSessionsList.innerHTML = recent.map((session) =>
          '<li>' +
            '<time datetime="' + escapeAttr(session.at) + '">' + escapeAttr(formatDate(session.at)) + '</time>' +
            '<span>' + escapeAttr(setLabel(session.set)) + ' · ' + escapeAttr(levelLabel(session.level)) + '</span>' +
            '<strong>' + session.percent + '%</strong>' +
          '</li>'
        ).join('');
      }
    }

    if (resetProgress) resetProgress.disabled = answered === 0;
  }

  if (resetProgress) {
    resetProgress.addEventListener('click', () => {
      if (!window.confirm('Сбросить статистику по предмету «' + DATA.title + '»? Действие нельзя отменить.')) return;
      if (store && store.resetSubject) store.resetSubject(SUBJECT_ID);
      quizState.results = {};
      updateSetButtons();
      renderProgress();
    });
  }

  renderProgress();
  if (store && store.subscribe) store.subscribe(renderProgress);

  /* ---------- Словарные слова ---------- */

  const vocabSection = $('#vocabulary');
  const wordGrid = $('#wordGrid');
  const wordSearch = $('#wordSearch');
  const clearSearch = $('#clearSearch');
  const trainingToggle = $('#trainingToggle');
  const trainerNote = $('#trainerNote');
  const letterFilter = $('#letterFilter');
  const wordCount = $('#wordCount');
  const vocabEmpty = $('#vocabEmpty');
  const resetWords = $('#resetWords');
  const loadMore = $('#loadMore');
  const WORD_STEP = 18;

  const sortedWords = WORDS.slice().sort((a, b) => a.plain.localeCompare(b.plain, 'ru'));

  const wordState = {
    query: '',
    letter: 'all',
    training: false,
    limit: WORD_STEP,
    revealed: new Set()
  };

  function buildLetterFilter() {
    if (!letterFilter) return;
    const available = ALPHABET
      .map((letter) => letter.u)
      .filter((letter) => sortedWords.some((word) => word.plain.charAt(0).toUpperCase() === letter));

    const chip = (letter, label, extraClass) =>
      '<button type="button" class="letter-chip ' + extraClass + '" data-letter="' + letter + '" aria-pressed="' +
      (letter === wordState.letter ? 'true' : 'false') + '">' + label + '</button>';

    letterFilter.innerHTML = chip('all', 'Все', 'chip-all' + (wordState.letter === 'all' ? ' is-active' : '')) +
      available.map((letter) => chip(letter, letter, letter === wordState.letter ? 'is-active' : '')).join('');
  }

  function syncLetterChips() {
    $$('.letter-chip', letterFilter).forEach((chip) => {
      const active = chip.dataset.letter === wordState.letter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
  }

  function wordCardMarkup(word) {
    const letter = word.plain.charAt(0).toUpperCase();
    const revealed = wordState.revealed.has(word.plain);
    const actionLabel = (revealed ? 'Скрыть значение слова «' : 'Показать значение слова «') + word.word + '»';
    const openAttrs = wordState.training
      ? ' tabindex="0" role="button" aria-pressed="' + String(revealed) + '" aria-label="' + escapeAttr(actionLabel) + '"'
      : '';

    return '<article class="word-card' + (wordState.training && revealed ? ' is-revealed' : '') +
      '" data-word="' + escapeAttr(word.plain) + '"' + openAttrs + '>' +
      '<div class="word-top"><span class="word-letter" aria-hidden="true">' + letter + '</span><span class="word-pos">' +
      word.pos + '</span></div>' +
      '<h3 class="word-title">' + word.word + '</h3>' +
      '<span class="word-transcription">' + escapeAttr(word.transcription || '') + '</span>' +
      '<p class="word-meaning">' + word.meaning + '</p>' +
      '<p class="word-example">«' + word.example + '»</p>' +
      '<span class="word-hint" aria-hidden="true"><span class="hint-show">Показать значение</span><span class="hint-hide">Скрыть значение</span></span>' +
      '</article>';
  }

  function renderWords() {
    if (!wordGrid) return;
    const query = normalizeText(wordState.query);
    const filtered = sortedWords.filter((word) => {
      const letterOk = wordState.letter === 'all' ||
        word.plain.charAt(0).toUpperCase() === wordState.letter;
      if (!letterOk) return false;
      if (!query) return true;
      const haystack = normalizeText(word.plain + ' ' + word.meaning + ' ' + word.example);
      return haystack.includes(query);
    });

    const visible = filtered.slice(0, wordState.limit);
    wordGrid.innerHTML = visible.map(wordCardMarkup).join('');
    wordGrid.hidden = filtered.length === 0;
    if (vocabEmpty) vocabEmpty.hidden = filtered.length !== 0;

    if (wordCount) {
      if (!filtered.length) {
        wordCount.textContent = 'Ничего не найдено';
      } else if (visible.length < filtered.length) {
        wordCount.textContent = 'Показано ' + visible.length + ' из ' + filtered.length + ' ' +
          plural(filtered.length, ['слова', 'слов', 'слов']);
      } else {
        wordCount.textContent = 'Найдено: ' + filtered.length + ' ' +
          plural(filtered.length, ['слово', 'слова', 'слов']);
      }
    }

    if (loadMore) {
      const remaining = filtered.length - visible.length;
      loadMore.hidden = remaining <= 0;
      if (remaining > 0) {
        loadMore.textContent = 'Показать ещё ' + Math.min(WORD_STEP, remaining);
      }
    }
  }

  function toggleWordCard(card) {
    if (!wordState.training || !card) return;
    const key = card.dataset.word;
    if (wordState.revealed.has(key)) {
      wordState.revealed.delete(key);
      card.classList.remove('is-revealed');
      card.setAttribute('aria-pressed', 'false');
      card.setAttribute('aria-label', 'Показать значение слова «' + $('.word-title', card).textContent + '»');
    } else {
      wordState.revealed.add(key);
      card.classList.add('is-revealed');
      card.setAttribute('aria-pressed', 'true');
      card.setAttribute('aria-label', 'Скрыть значение слова «' + $('.word-title', card).textContent + '»');
    }
  }

  function resetWordFilters() {
    wordState.query = '';
    wordState.letter = 'all';
    wordState.limit = WORD_STEP;
    if (wordSearch) wordSearch.value = '';
    if (clearSearch) clearSearch.hidden = true;
    syncLetterChips();
    renderWords();
  }

  buildLetterFilter();
  renderWords();

  if (wordSearch) {
    wordSearch.addEventListener('input', () => {
      wordState.query = wordSearch.value;
      wordState.limit = WORD_STEP;
      if (clearSearch) clearSearch.hidden = !wordSearch.value;
      renderWords();
    });

    wordSearch.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && wordSearch.value) {
        event.preventDefault();
        resetWordFilters();
      }
    });
  }

  if (clearSearch) {
    clearSearch.addEventListener('click', () => {
      if (wordSearch) wordSearch.value = '';
      wordState.query = '';
      wordState.limit = WORD_STEP;
      clearSearch.hidden = true;
      renderWords();
      if (wordSearch) wordSearch.focus();
    });
  }

  if (letterFilter) {
    letterFilter.addEventListener('click', (event) => {
      const chip = event.target.closest('.letter-chip');
      if (!chip) return;
      wordState.letter = chip.dataset.letter;
      wordState.limit = WORD_STEP;
      syncLetterChips();
      renderWords();
    });
  }

  if (trainingToggle) {
    trainingToggle.addEventListener('click', () => {
      wordState.training = !wordState.training;
      trainingToggle.setAttribute('aria-pressed', String(wordState.training));
      if (vocabSection) vocabSection.classList.toggle('is-training', wordState.training);
      if (trainerNote) trainerNote.hidden = !wordState.training;
      wordState.revealed.clear();
      renderWords();
    });
  }

  if (wordGrid) {
    wordGrid.addEventListener('click', (event) => {
      const card = event.target.closest('.word-card');
      if (card) toggleWordCard(card);
    });

    wordGrid.addEventListener('keydown', (event) => {
      if (!wordState.training) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('.word-card');
      if (!card) return;
      event.preventDefault();
      toggleWordCard(card);
    });
  }

  if (loadMore) {
    loadMore.addEventListener('click', () => {
      wordState.limit += WORD_STEP;
      renderWords();
    });
  }

  if (resetWords) resetWords.addEventListener('click', resetWordFilters);

  /* ---------- Алфавит ---------- */

  const letterGrid = $('#letterGrid');
  const letterCard = $('#letterCard');
  const letterDialog = $('#letterDialog');
  const letterDialogContent = $('#letterDialogContent');
  const dialogClose = $('#dialogClose');
  let selectedLetter = 0;

  const SPEAKER_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
    '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

  function letterInnerMarkup(letter) {
    return '<div class="letter-card-head">' +
        '<span class="type-pill type-' + letter.type + '">' + LETTER_TYPES[letter.type] + '</span>' +
        '<span class="letter-num">Буква ' + (selectedLetter + 1) + ' из ' + ALPHABET.length + '</span>' +
        '<button class="icon-btn speak-name" type="button" data-speak="' + escapeAttr(letter.u) +
          '" data-speak-lang="' + escapeAttr(SPEECH_LANG) +
          '" aria-label="Прослушать букву" title="Прослушать букву">' + SPEAKER_ICON + '</button>' +
      '</div>' +
      '<div class="letter-big"><span>' + letter.u + '</span><span>' + letter.l + '</span></div>' +
      '<p class="letter-name">Название буквы — <b>«' + letter.name + '»</b></p>' +
      '<div class="letter-facts">' +
        '<div class="fact"><span>Звук</span><strong>' + letter.sound + '</strong></div>' +
        '<div class="fact"><span>Тип</span><strong>' + LETTER_TYPES[letter.type] + '</strong></div>' +
      '</div>' +
      '<div class="letter-example">' +
        '<span>Пример</span>' +
        '<strong>' + letter.word + '</strong>' +
        '<small>' + letter.note + '</small>' +
        '<div class="letter-actions">' +
          '<button class="btn btn-soft speak-btn" type="button" data-speak="' + escapeAttr(letter.plain) +
            '" data-speak-lang="' + escapeAttr(SPEECH_LANG) + '">' +
            SPEAKER_ICON + ' Произнести слово</button>' +
        '</div>' +
      '</div>' +
      '<p class="letter-hint">Выберите другую букву в таблице</p>';
  }

  function renderLetterGrid() {
    if (!letterGrid) return;
    letterGrid.innerHTML = ALPHABET.map((letter, index) => {
      const active = index === selectedLetter;
      return '<button type="button" class="letter-btn' + (active ? ' is-active' : '') + '" data-index="' + index +
        '" data-type="' + letter.type + '" aria-pressed="' + active + '">' +
        '<span class="letter-upper">' + letter.u + '</span>' +
        '<span class="letter-lower">' + letter.l + '</span>' +
        '<span class="letter-name-small">«' + letter.name + '»</span>' +
        '<span class="visually-hidden"> — ' + LETTER_TYPES[letter.type].toLowerCase() + '</span>' +
        '</button>';
    }).join('');
  }

  function renderSelectedLetter() {
    const letter = ALPHABET[selectedLetter];
    if (!letter) return;
    if (letterCard) {
      letterCard.dataset.watermark = letter.u;
      letterCard.innerHTML = letterInnerMarkup(letter);
    }
    $$('.letter-btn', letterGrid).forEach((button) => {
      const active = Number(button.dataset.index) === selectedLetter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function openLetterDialog() {
    if (!letterDialog || !letterDialogContent) return;
    const letter = ALPHABET[selectedLetter];
    letterDialogContent.innerHTML = '<div class="letter-card" data-watermark="' + letter.u + '">' +
      letterInnerMarkup(letter) + '</div>';
    if (typeof letterDialog.showModal === 'function' && !letterDialog.open) {
      letterDialog.showModal();
    }
  }

  if (letterGrid) {
    letterGrid.addEventListener('click', (event) => {
      const button = event.target.closest('.letter-btn');
      if (!button) return;
      selectedLetter = Number(button.dataset.index);
      renderSelectedLetter();
      if (window.matchMedia('(max-width: 940px)').matches) openLetterDialog();
    });
  }

  if (dialogClose && letterDialog) {
    dialogClose.addEventListener('click', () => letterDialog.close());
  }

  if (letterDialog) {
    letterDialog.addEventListener('click', (event) => {
      if (event.target === letterDialog) letterDialog.close();
    });
  }

  renderLetterGrid();
  renderSelectedLetter();

  /* ---------- Статистика и навигация ---------- */

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  StudyHub.englishPage = {
    quizState,
    renderProgress,
    resetQuiz,
    renderWords,
    renderSelectedLetter
  };
})();
