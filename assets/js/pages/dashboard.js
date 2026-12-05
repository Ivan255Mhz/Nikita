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

  function renderActiveSubject() {
    const container = $('#activeSubject');
    if (!container || !activeSubject) return;
    const stats = StudyHub.store.getSubject(RUSSIAN_ID);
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
      .map((subject) =>
        '<article class="subject-card is-planned" data-tone="' + escapeAttr(subject.tone) + '">' +
          '<div class="card-top">' +
            '<span class="subject-icon" aria-hidden="true">' + escapeAttr(subject.icon) + '</span>' +
            '<span class="status-chip">' + escapeAttr(subject.note || 'В планах') + '</span>' +
          '</div>' +
          '<h3 class="card-title">' + escapeAttr(subject.title) + '</h3>' +
          '<p class="card-text">' + escapeAttr(subject.description) + '</p>' +
        '</article>'
      ).join('');
  }

  function setLabel(setId) {
    const item = setDefinitions.find((set) => set.id === setId);
    return item ? item.title : setId;
  }

  function updateHeroStats() {
    const stats = StudyHub.store.getSubject(RUSSIAN_ID);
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
    const stats = StudyHub.store.getSubject(RUSSIAN_ID);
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
    const stats = StudyHub.store.getSubject(RUSSIAN_ID);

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
    const stats = StudyHub.store.getSubject(RUSSIAN_ID);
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

  function refresh() {
    updateHeroStats();
    updateSummary();
    updateSetStats();
    updateRecent();
  }

  function renderAll() {
    renderActiveSubject();
    renderPlannedSubjects();
    refresh();
  }

  renderAll();

  if (StudyHub.store && StudyHub.store.subscribe) {
    StudyHub.store.subscribe(refresh);
  }

  StudyHub.dashboard = { refresh, renderAll };
})();
