'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  const { $, $$, plural, percent, escapeAttr, formatNumber, formatDate } = StudyHub.utils;

  const RUSSIAN_ID = 'russian';
  const subjects = Array.isArray(StudyHub.subjects) ? StudyHub.subjects : [];
  const activeSubject = subjects.find((subject) => subject.status === 'active');
  const setDefinitions = activeSubject && Array.isArray(activeSubject.sets)
    ? activeSubject.sets
    : [];
  const store = StudyHub.store;

  /* ---------- Предметы ---------- */

  function renderActiveSubject() {
    const container = $('#activeSubject');
    if (!container || !activeSubject) return;
    const stats = store.getSubject(RUSSIAN_ID);
    const accuracy = percent(stats.totals.correct, stats.totals.answered);

    container.innerHTML =
      '<a class="subject-spotlight" href="' + escapeAttr(activeSubject.href) + '" data-tone="' + escapeAttr(activeSubject.tone) + '">' +
        '<span class="spotlight-mark" aria-hidden="true">' + escapeAttr(activeSubject.icon) + '</span>' +
        '<span class="spotlight-copy">' +
          '<p class="eyebrow"><span class="eyebrow-dot"></span> Доступный предмет</p>' +
          '<strong class="spotlight-title">' + escapeAttr(activeSubject.title) + '</strong>' +
          '<p>' + escapeAttr(activeSubject.description) + '</p>' +
          '<span class="spotlight-meta">' +
            activeSubject.meta.map((item) => '<span>' + escapeAttr(item) + '</span>').join('') +
          '</span>' +
        '</span>' +
        '<span class="spotlight-state">' +
          '<span class="state-label">Ваш прогресс</span>' +
          '<strong>' + (stats.totals.answered ? accuracy + '%' : '—') + '</strong>' +
          '<span class="state-note">' + formatNumber(stats.totals.answered) + ' ' +
            plural(stats.totals.answered, ['ответ', 'ответа', 'ответов']) + '</span>' +
          '<span class="spotlight-cta">Открыть предмет <span aria-hidden="true">→</span></span>' +
        '</span>' +
      '</a>';
  }

  function renderPlannedSubjects() {
    const grid = $('#subjectGrid');
    if (!grid) return;

    grid.innerHTML = subjects
      .filter((subject) => subject.status !== 'active')
      .map((subject) => {
        const isAvailable = Boolean(subject.href);
        const tag = isAvailable ? 'a' : 'article';
        const href = isAvailable ? ' href="' + escapeAttr(subject.href) + '"' : '';
        return '<' + tag + ' class="subject-card ' + (isAvailable ? 'is-available' : 'is-planned') + '" ' +
          'data-tone="' + escapeAttr(subject.tone) + '"' + href + '>' +
          '<div class="card-top">' +
            '<span class="subject-icon" aria-hidden="true">' + escapeAttr(subject.icon) + '</span>' +
            '<span class="status-chip">' + escapeAttr(subject.note || 'В планах') + '</span>' +
          '</div>' +
          '<h3 class="card-title">' + escapeAttr(subject.title) + '</h3>' +
          '<p class="card-text">' + escapeAttr(subject.description) + '</p>' +
          (isAvailable ? '<span class="card-open">Перейти <span aria-hidden="true">→</span></span>' : '') +
        '</' + tag + '>';
      }).join('');
  }

  function renderCustomSubjects() {
    const section = $('#customSubjectsSection');
    const grid = $('#customSubjectGrid');
    const count = $('#customSubjectsCount');
    if (!section || !grid) return;

    const customSubjects = store.getCustomSubjects();
    section.hidden = customSubjects.length === 0;
    if (count) {
      count.textContent = customSubjects.length + ' ' +
        plural(customSubjects.length, ['предмет', 'предмета', 'предметов']);
    }

    grid.innerHTML = customSubjects.map((subject) =>
      '<a class="subject-card is-custom" data-tone="' + escapeAttr(subject.tone) + '" ' +
        'data-custom-id="' + escapeAttr(subject.id) + '" ' +
        'href="subjects/custom.html?id=' + encodeURIComponent(subject.id) + '">' +
        '<div class="card-top">' +
          '<span class="subject-icon" aria-hidden="true">' + escapeAttr(subject.icon) + '</span>' +
          '<span class="status-chip">Мой предмет</span>' +
        '</div>' +
        '<h3 class="card-title">' + escapeAttr(subject.title) + '</h3>' +
        '<p class="card-text">' + escapeAttr(subject.description) + '</p>' +
        '<span class="card-open">Открыть предмет <span aria-hidden="true">→</span></span>' +
      '</a>'
    ).join('');
  }

  /* ---------- Прогресс ---------- */

  function setLabel(setId) {
    const item = setDefinitions.find((set) => set.id === setId);
    return item ? item.title : setId;
  }

  function updateHeroStats() {
    const stats = store.getSubject(RUSSIAN_ID);
    const answered = $('#heroAnswered');
    const accuracy = $('#heroAccuracy');
    const sessions = $('#heroSessions');
    const total = stats.totals.answered;
    const value = percent(stats.totals.correct, total);

    if (answered) answered.textContent = formatNumber(total);
    if (accuracy) accuracy.textContent = total ? value + '%' : '—';
    if (sessions) sessions.textContent = formatNumber(stats.totals.sessions);
  }

  function updateSummary() {
    const stats = store.getSubject(RUSSIAN_ID);
    const total = stats.totals.answered;
    const value = percent(stats.totals.correct, total);
    const ring = $('#dashAccuracyRing');
    const accuracy = $('#dashAccuracy');
    const meta = $('#dashSummaryMeta');

    if (ring) ring.style.setProperty('--value', String(value));
    if (accuracy) accuracy.textContent = total ? value + '%' : '—';
    if (meta) {
      if (!total) {
        meta.textContent = 'Пока нет ответов. Пройдите первое упражнение.';
      } else {
        meta.textContent = stats.totals.correct + ' из ' + total + ' ответов верно · ' +
          stats.totals.sessions + ' ' + plural(stats.totals.sessions, ['тренировка', 'тренировки', 'тренировок']);
      }
    }
  }

  function updateSetStats() {
    const list = $('#dashSetStats');
    if (!list) return;
    const stats = store.getSubject(RUSSIAN_ID);

    list.innerHTML = setDefinitions.map((definition) => {
      const row = stats.bySet[definition.id] || { answered: 0, correct: 0 };
      const value = percent(row.correct, row.answered);
      return '<li>' +
        '<div class="bar-top"><span>' + escapeAttr(definition.title) + '</span><strong>' +
          (row.answered ? value + '%' : '—') + '</strong></div>' +
        '<span class="mini-bar"><i style="width:' + value + '%"></i></span>' +
        '<small>' + formatNumber(row.answered) + ' ' +
          plural(row.answered, ['ответ', 'ответа', 'ответов']) + '</small>' +
        '</li>';
    }).join('');
  }

  function updateRecent() {
    const list = $('#dashRecent');
    if (!list) return;
    const stats = store.getSubject(RUSSIAN_ID);
    const recent = stats.sessions.slice(0, 3);

    if (!recent.length) {
      list.innerHTML = '<li class="is-empty"><span>Занятий ещё не было.</span></li>';
      return;
    }

    list.innerHTML = recent.map((session) => {
      const date = formatDate(session.at);
      return '<li>' +
        '<time datetime="' + escapeAttr(session.at) + '">' + escapeAttr(date) + '</time>' +
        '<span>' + escapeAttr(setLabel(session.set)) + '</span>' +
        '<strong>' + session.percent + '%</strong>' +
        '</li>';
    }).join('');
  }

  /* ---------- Добавление предмета ---------- */

  const subjectDialog = $('#subjectDialog');
  const subjectForm = $('#subjectForm');
  const titleInput = $('#newSubjectTitle');
  const descriptionInput = $('#newSubjectDescription');
  const iconInput = $('#newSubjectIcon');
  const formError = $('#subjectFormError');
  const addSubjectBtn = $('#addSubjectBtn');
  const subjectFeedback = $('#subjectFeedback');
  let iconTouched = false;
  let feedbackTimer = 0;

  function autoIcon(title) {
    return Array.from(String(title).trim()).slice(0, 2).join('').toUpperCase();
  }

  function showFormError(message) {
    if (!formError) return;
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearFormError() {
    if (!formError) return;
    formError.hidden = true;
    formError.textContent = '';
  }

  function showFeedback(message) {
    if (!subjectFeedback) return;
    window.clearTimeout(feedbackTimer);
    subjectFeedback.textContent = message;
    subjectFeedback.hidden = false;
    feedbackTimer = window.setTimeout(() => {
      subjectFeedback.hidden = true;
    }, 4500);
  }

  function openSubjectDialog() {
    if (!subjectDialog || typeof subjectDialog.showModal !== 'function') {
      showFeedback('Этот браузер не поддерживает добавление предметов через диалог.');
      return;
    }
    if (subjectDialog.open) return;
    subjectForm.reset();
    iconTouched = false;
    clearFormError();
    iconInput.value = '';
    subjectDialog.showModal();
    titleInput.focus();
  }

  if (addSubjectBtn) {
    addSubjectBtn.addEventListener('click', openSubjectDialog);
  }

  if (titleInput && iconInput) {
    titleInput.addEventListener('input', () => {
      if (!iconTouched) iconInput.value = autoIcon(titleInput.value);
    });
    iconInput.addEventListener('input', () => {
      iconTouched = true;
    });
  }

  if (subjectDialog) {
    const close = () => subjectDialog.close();
    $('#subjectDialogClose')?.addEventListener('click', close);
    $('#subjectDialogCancel')?.addEventListener('click', close);
    subjectDialog.addEventListener('click', (event) => {
      if (event.target === subjectDialog) subjectDialog.close();
    });
    subjectDialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      subjectDialog.close();
    });
    subjectDialog.addEventListener('close', () => {
      clearFormError();
      if (addSubjectBtn) addSubjectBtn.focus();
    });
    subjectDialog.addEventListener('cancel', () => {
      clearFormError();
    });
  }

  if (subjectForm) {
    subjectForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!titleInput) return;
      const title = titleInput.value.trim();
      if (!title) {
        showFormError('Введите название предмета.');
        titleInput.focus();
        return;
      }

      const toneField = subjectForm.querySelector('input[name="tone"]:checked');
      const result = store.addCustomSubject({
        title,
        description: descriptionInput ? descriptionInput.value : '',
        icon: iconInput ? iconInput.value : '',
        tone: toneField ? toneField.value : 'clay'
      });

      if (!result.ok) {
        if (result.error === 'duplicate') {
          showFormError('Предмет с таким названием уже есть.');
        } else if (result.error === 'limit') {
          showFormError('Достигнут лимит добавленных предметов.');
        } else {
          showFormError('Не удалось добавить предмет. Проверьте название.');
        }
        titleInput.focus();
        return;
      }

      clearFormError();
      if (subjectDialog) subjectDialog.close();
      renderCustomSubjects();
      showFeedback('Предмет «' + result.subject.title + '» добавлен.');
      window.setTimeout(() => {
        const card = $('[data-custom-id="' + result.subject.id + '"]');
        if (card) card.focus();
      }, 0);
    });
  }

  function refreshStats() {
    updateHeroStats();
    updateSummary();
    updateSetStats();
    updateRecent();
  }

  function refreshAfterStoreChange() {
    renderCustomSubjects();
    refreshStats();
  }

  function renderAll() {
    renderActiveSubject();
    renderPlannedSubjects();
    renderCustomSubjects();
    refreshStats();
  }

  renderAll();

  if (store && store.subscribe) {
    store.subscribe(refreshAfterStoreChange);
  }

  StudyHub.dashboard = { refresh: refreshStats, renderAll, renderCustomSubjects, openSubjectDialog };
})();
