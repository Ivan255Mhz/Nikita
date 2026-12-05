'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  const { $, escapeAttr } = StudyHub.utils;
  const store = StudyHub.store;
  const languages = Array.isArray(StudyHub.languages) ? StudyHub.languages : [];
  const grid = $('#languageGrid');
  const preview = $('#languagePreview');

  if (!grid || !preview) return;

  const stored = store && store.getPreference ? store.getPreference('language', '') : '';
  let selected = languages.some((language) => language.id === stored) ? stored : '';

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
      '<div class="language-next">' +
        '<span>Следующий шаг</span>' +
        '<p>Добавим словарь, произношение и упражнения по этому языку.</p>' +
      '</div>' +
      '<button class="btn btn-ghost btn-sm" id="clearLanguage" type="button">Сбросить выбор</button>';

    const clear = $('#clearLanguage');
    if (clear) {
      clear.addEventListener('click', () => {
        selected = '';
        if (store && store.setPreference) store.setPreference('language', '');
        renderGrid(false);
        renderPreview();
        const first = $('.language-card', grid);
        if (first) first.focus({ preventScroll: true });
      });
    }
  }

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('.language-card');
    if (!button) return;
    const id = button.dataset.language;
    if (!id || id === selected) return;
    selected = id;
    if (store && store.setPreference) store.setPreference('language', id);
    renderGrid(true);
    renderPreview();
  });

  renderGrid(false);
  renderPreview();

  StudyHub.languagesPage = {
    getSelected: () => selected,
    select: (id) => {
      const button = $('[data-language="' + id + '"]', grid);
      if (button) button.click();
    }
  };
})();
