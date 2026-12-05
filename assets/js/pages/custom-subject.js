'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  const { $, formatDate } = StudyHub.utils;
  const store = StudyHub.store;
  const params = new URLSearchParams(window.location.search);
  const subjectId = params.get('id');
  const subject = store && subjectId ? store.findCustomSubject(subjectId) : null;

  const head = $('#customHead');
  const body = $('#customBody');
  const notFound = $('#customNotFound');
  const deleteButton = $('#deleteCustomBtn');

  function showNotFound() {
    if (head) head.hidden = true;
    if (body) body.hidden = true;
    if (notFound) notFound.hidden = false;
    document.title = 'Предмет не найден — По полочкам';
  }

  if (!subject) {
    showNotFound();
    return;
  }

  document.title = subject.title + ' — По полочкам';
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.setAttribute('content', subject.title + ' — предмет в учебном кабинете «По полочкам».');
  }

  if (head) {
    head.hidden = false;
    head.dataset.tone = subject.tone;
  }
  if (body) body.hidden = false;

  const mark = $('#customMark');
  const title = $('#customTitle');
  const description = $('#customDescription');
  const date = $('#customDate');

  if (mark) mark.textContent = subject.icon;
  if (title) title.textContent = subject.title;
  if (description) description.textContent = subject.description;
  if (date) {
    const created = formatDate(subject.createdAt, { day: 'numeric', month: 'long', year: 'numeric' });
    date.textContent = created ? 'Добавлено ' + created : '';
  }

  if (deleteButton) {
    deleteButton.addEventListener('click', () => {
      const confirmed = window.confirm(
        'Удалить предмет «' + subject.title + '»? Карточка и все связанные данные будут удалены из этого браузера.'
      );
      if (!confirmed) return;
      store.removeCustomSubject(subject.id);
      window.location.href = '../index.html';
    });
  }
})();
