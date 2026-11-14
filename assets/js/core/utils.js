'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  function plural(n, forms) {
    const value = Math.abs(n) % 100;
    const last = value % 10;
    if (value > 10 && value < 20) return forms[2];
    if (last > 1 && last < 5) return forms[1];
    if (last === 1) return forms[0];
    return forms[2];
  }

  function normalizeText(text) {
    return String(text)
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u0300-\u0361]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeAttr(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function percent(correct, total) {
    if (!total) return 0;
    return Math.round((correct / total) * 100);
  }

  function formatDate(value, options = {}) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'short',
      ...options
    }).format(date);
  }

  function formatNumber(value) {
    return new Intl.NumberFormat('ru-RU').format(Number(value) || 0);
  }

  StudyHub.utils = {
    $,
    $$,
    plural,
    normalizeText,
    escapeAttr,
    percent,
    formatDate,
    formatNumber
  };
})();
