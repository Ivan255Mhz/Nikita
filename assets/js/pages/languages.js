'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  const { $, escapeAttr } = StudyHub.utils;
  const store = StudyHub.store;
  const languages = Array.isArray(StudyHub.languages) ? StudyHub.languages : [];
  const options = StudyHub.languageOptions || { levels: [], goals: [] };
  const levels = Array.isArray(options.levels) ? options.levels : [];
  const goals = Array.isArray(options.goals) ? options.goals : [];
  const grid = $('#languageGrid');
  const preview = $('#languagePreview');
  const phrasebookPanel = $('#phrasebookPanel');
  const phrasebookList = $('#phrasebookList');
  const phrasebookTitle = $('#phrasebookTitle');
  const phrasebookLead = $('#phrasebookLead');
  const phrasebookCount = $('#phrasebookCount');

  if (!grid || !preview) return;

  const stored = store && store.getPreference ? store.getPreference('language', '') : '';
  let selected = languages.some((language) => language.id === stored) ? stored : '';

  const SPEAKER_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
    '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

  const LEVEL_HINTS = {
    start: 'Начните с приветствий и базовых фраз.',
    basic: 'Закрепите простые диалоги, числа и повседневную лексику.',
    medium: 'Добавьте чтение и разговорную практику.',
    advanced: 'Поддерживайте язык через тексты и обсуждения.'
  };

  const GOAL_HINTS = {
    travel: 'Соберите фразы для поездок: транспорт, отель и кафе.',
    work: 'Добавьте деловую лексику и формулы вежливости.',
    study: 'Потренируйте чтение и объяснение своими словами.',
    self: 'Выбирайте темы по интересам и занимайтесь понемногу.'
  };

  function flagMarkup(flag) {
    if (flag === 'gb') {
      return '<span class="flag flag-gb" aria-hidden="true">' +
        '<svg viewBox="0 0 60 36" preserveAspectRatio="xMidYMid slice">' +
          '<rect width="60" height="36" fill="#012169"/>' +
          '<path d="M0 0 60 36M60 0 0 36" stroke="#fff" stroke-width="8"/>' +
          '<path d="M0 0 60 36M60 0 0 36" stroke="#c8102e" stroke-width="4"/>' +
          '<path d="M30 0v36M0 18h60" stroke="#fff" stroke-width="12"/>' +
          '<path d="M30 0v36M0 18h60" stroke="#c8102e" stroke-width="7"/>' +
        '</svg>' +
      '</span>';
    }
    return '<span class="flag flag-' + escapeAttr(flag) + '" aria-hidden="true"></span>';
  }

  function selectedLanguage() {
    return languages.find((language) => language.id === selected) || null;
  }

  function getProfile() {
    return store && store.getLanguageProfile
      ? store.getLanguageProfile(selected)
      : { level: 'start', goal: 'self' };
  }

  function renderGrid(focusSelected) {
    grid.innerHTML = languages.map((language) => {
      const isSelected = language.id === selected;
      return '<button type="button" class="language-card' + (isSelected ? ' is-selected' : '') + '" ' +
        'data-language="' + escapeAttr(language.id) + '" aria-pressed="' + String(isSelected) + '">' +
        flagMarkup(language.flag) +
        '<span class="language-info">' +
          '<strong>' + escapeAttr(language.name) + '</strong>' +
          '<span lang="' + escapeAttr(language.lang) + '">' + escapeAttr(language.native) + '</span>' +
        '</span>' +
        '<span class="language-check" aria-hidden="true">✓</span>' +
      '</button>';
    }).join('');

    if (focusSelected && selected) {
      const button = $('[data-language="' + selected + '"]', grid);
      if (button) button.focus({ preventScroll: true });
    }
  }

  function profileChips(items, current, attribute) {
    return items.map((item) =>
      '<button type="button" class="profile-chip' + (item.id === current ? ' is-active' : '') + '" ' +
        attribute + '="' + escapeAttr(item.id) + '" aria-pressed="' + String(item.id === current) + '" ' +
        'title="' + escapeAttr(item.note || '') + '">' +
        escapeAttr(item.label) +
      '</button>'
    ).join('');
  }

  function renderPreview() {
    const language = selectedLanguage();
    if (!language) {
      preview.innerHTML =
        '<div class="language-preview-empty">' +
          '<span class="preview-orb" aria-hidden="true">Яз</span>' +
          '<p class="eyebrow">Начните с выбора</p>' +
          '<h2>Язык пока не выбран</h2>' +
          '<p>Нажмите на карточку — кабинет запомнит направление в этом браузере и покажет небольшой стартовый пример.</p>' +
        '</div>';
      return;
    }

    const profile = getProfile();
    const level = levels.find((item) => item.id === profile.level) || levels[0] || { label: 'С нуля', note: '' };
    const goal = goals.find((item) => item.id === profile.goal) || goals[0] || { label: 'Для себя', note: '' };
    const levelHint = LEVEL_HINTS[profile.level] || '';
    const goalHint = GOAL_HINTS[profile.goal] || '';

    preview.innerHTML =
      '<div class="language-preview-head">' +
        flagMarkup(language.flag) +
        '<div>' +
          '<p class="eyebrow">Вы выбрали</p>' +
          '<h2>' + escapeAttr(language.name) + '</h2>' +
          '<p class="language-native" lang="' + escapeAttr(language.lang) + '">' + escapeAttr(language.native) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="greeting-card">' +
        '<span>Приветствие</span>' +
        '<strong lang="' + escapeAttr(language.lang) + '">' + escapeAttr(language.greeting) + '</strong>' +
        '<small>' + escapeAttr(language.pronunciation) + '</small>' +
      '</div>' +
      '<p class="language-preview-note">' + escapeAttr(language.note) + '</p>' +
      '<fieldset class="profile-group">' +
        '<legend>Уровень</legend>' +
        '<div class="profile-chips">' + profileChips(levels, profile.level, 'data-profile-level') + '</div>' +
      '</fieldset>' +
      '<fieldset class="profile-group">' +
        '<legend>Цель</legend>' +
        '<div class="profile-chips">' + profileChips(goals, profile.goal, 'data-profile-goal') + '</div>' +
      '</fieldset>' +
      '<div class="profile-plan">' +
        '<span>Ваш ориентир: ' + escapeAttr(level.label.toLowerCase()) + ' · ' + escapeAttr(goal.label.toLowerCase()) + '</span>' +
        '<p>' + escapeAttr(levelHint) + ' ' + escapeAttr(goalHint) + '</p>' +
      '</div>' +
      (language.course
        ? '<a class="btn btn-primary btn-sm language-course-link" href="' + escapeAttr(language.course) +
          '">Открыть полный курс <span aria-hidden="true">→</span></a>'
        : '') +
      '<button class="btn btn-ghost btn-sm" id="clearLanguage" type="button">Сбросить выбор</button>';
  }

  function renderPhrasebook() {
    if (!phrasebookPanel || !phrasebookList) return;
    const language = selectedLanguage();
    if (!language) {
      phrasebookPanel.hidden = true;
      phrasebookList.innerHTML = '';
      return;
    }

    phrasebookPanel.hidden = false;
    if (phrasebookTitle) phrasebookTitle.textContent = 'Мини-разговорник · ' + language.name;
    if (phrasebookLead) phrasebookLead.textContent = 'Шесть базовых фраз с произношением — хороший первый шаг.';
    if (phrasebookCount) {
      const count = Array.isArray(language.phrases) ? language.phrases.length : 0;
      phrasebookCount.textContent = count + ' фраз';
    }

    phrasebookList.innerHTML = (language.phrases || []).map((phrase) =>
      '<li class="phrase-card">' +
        '<div class="phrase-text">' +
          '<strong lang="' + escapeAttr(language.lang) + '">' + escapeAttr(phrase.native) + '</strong>' +
          '<span>' + escapeAttr(phrase.ru) + '</span>' +
        '</div>' +
        '<div class="phrase-side">' +
          '<span class="phrase-transcription">' + escapeAttr(phrase.transcription) + '</span>' +
          '<button class="phrase-speak" type="button" data-speak="' + escapeAttr(phrase.native) + '" ' +
            'data-speak-lang="' + escapeAttr(language.speech) + '" ' +
            'aria-label="Прослушать фразу «' + escapeAttr(phrase.native) + '»">' +
            SPEAKER_ICON +
          '</button>' +
        '</div>' +
      '</li>'
    ).join('');
  }

  function updateSelection(focusSelected) {
    renderGrid(focusSelected);
    renderPreview();
    renderPhrasebook();
  }

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('.language-card');
    if (!button) return;
    const id = button.dataset.language;
    if (!id || id === selected) return;
    selected = id;
    if (store && store.setPreference) store.setPreference('language', id);
    updateSelection(true);
  });

  preview.addEventListener('click', (event) => {
    if (!selected) return;
    const clear = event.target.closest('#clearLanguage');
    if (clear) {
      selected = '';
      if (store && store.setPreference) store.setPreference('language', '');
      updateSelection(false);
      const first = $('.language-card', grid);
      if (first) first.focus({ preventScroll: true });
      return;
    }

    const levelButton = event.target.closest('[data-profile-level]');
    if (levelButton) {
      store.setLanguageProfile(selected, { level: levelButton.dataset.profileLevel });
      renderPreview();
      const next = $('[data-profile-level="' + levelButton.dataset.profileLevel + '"]', preview);
      if (next) next.focus({ preventScroll: true });
      return;
    }

    const goalButton = event.target.closest('[data-profile-goal]');
    if (goalButton) {
      store.setLanguageProfile(selected, { goal: goalButton.dataset.profileGoal });
      renderPreview();
      const next = $('[data-profile-goal="' + goalButton.dataset.profileGoal + '"]', preview);
      if (next) next.focus({ preventScroll: true });
    }
  });

  updateSelection(false);

  StudyHub.languagesPage = {
    getSelected: () => selected,
    select: (id) => {
      const button = $('[data-language="' + id + '"]', grid);
      if (button) button.click();
    },
    renderPreview,
    renderPhrasebook
  };
})();
