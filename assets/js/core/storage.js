'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  const CACHE_KEY = 'polka.cache.v1';
  const SCHEMA_VERSION = 1;
  const MAX_SESSIONS = 12;

  const listeners = new Set();

  function now() {
    return new Date().toISOString();
  }

  function emptyCache() {
    const stamp = now();
    return {
      version: SCHEMA_VERSION,
      createdAt: stamp,
      updatedAt: stamp,
      preferences: {
        difficulty: 'all'
      },
      subjects: {}
    };
  }

  function emptySubject() {
    const stamp = now();
    return {
      createdAt: stamp,
      lastOpenedAt: null,
      lastActivityAt: null,
      totals: {
        answered: 0,
        correct: 0,
        sessions: 0
      },
      bySet: {},
      topics: {},
      sessions: []
    };
  }

  function ensureNumber(value) {
    return Number.isFinite(Number(value)) ? Number(value) : 0;
  }

  function normalizeSubject(raw) {
    const subject = raw && typeof raw === 'object' ? raw : {};
    const base = emptySubject();
    const totals = subject.totals && typeof subject.totals === 'object' ? subject.totals : {};

    const bySet = {};
    if (subject.bySet && typeof subject.bySet === 'object') {
      Object.keys(subject.bySet).forEach((key) => {
        const item = subject.bySet[key] || {};
        bySet[key] = {
          answered: ensureNumber(item.answered),
          correct: ensureNumber(item.correct),
          sessions: ensureNumber(item.sessions),
          bestPercent: ensureNumber(item.bestPercent),
          lastPercent: ensureNumber(item.lastPercent)
        };
      });
    }

    const topics = {};
    if (subject.topics && typeof subject.topics === 'object') {
      Object.keys(subject.topics).forEach((key) => {
        const item = subject.topics[key] || {};
        topics[key] = {
          answered: ensureNumber(item.answered),
          correct: ensureNumber(item.correct),
          set: typeof item.set === 'string' ? item.set : ''
        };
      });
    }

    return {
      createdAt: typeof subject.createdAt === 'string' ? subject.createdAt : base.createdAt,
      lastOpenedAt: typeof subject.lastOpenedAt === 'string' ? subject.lastOpenedAt : null,
      lastActivityAt: typeof subject.lastActivityAt === 'string' ? subject.lastActivityAt : null,
      totals: {
        answered: ensureNumber(totals.answered),
        correct: ensureNumber(totals.correct),
        sessions: ensureNumber(totals.sessions)
      },
      bySet,
      topics,
      sessions: Array.isArray(subject.sessions) ? subject.sessions.slice(0, MAX_SESSIONS) : []
    };
  }

  function normalizeCache(raw) {
    const base = emptyCache();
    if (!raw || typeof raw !== 'object') return base;

    const subjects = {};
    if (raw.subjects && typeof raw.subjects === 'object') {
      Object.keys(raw.subjects).forEach((key) => {
        subjects[key] = normalizeSubject(raw.subjects[key]);
      });
    }

    return {
      version: SCHEMA_VERSION,
      createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : base.createdAt,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : base.updatedAt,
      preferences: {
        difficulty: raw.preferences && raw.preferences.difficulty ? raw.preferences.difficulty : 'all'
      },
      subjects
    };
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? normalizeCache(JSON.parse(raw)) : emptyCache();
    } catch (error) {
      return emptyCache();
    }
  }

  let cache = readCache();

  function emit() {
    const snapshot = getCache();
    listeners.forEach((listener) => {
      try {
        listener(snapshot);
      } catch (error) {
        /* A broken subscriber must not break persistence. */
      }
    });
    window.dispatchEvent(new CustomEvent('studyhub:stats', { detail: snapshot }));
  }

  function persist() {
    cache.updatedAt = now();
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (error) {
      /* Private mode or a full quota: the UI still works with in-memory data. */
    }
    emit();
  }

  function ensureSubject(subjectId) {
    if (!cache.subjects[subjectId]) {
      cache.subjects[subjectId] = emptySubject();
    } else {
      cache.subjects[subjectId] = normalizeSubject(cache.subjects[subjectId]);
    }
    return cache.subjects[subjectId];
  }

  function getCache() {
    return normalizeCache(JSON.parse(JSON.stringify(cache)));
  }

  function getSubject(subjectId) {
    return normalizeSubject(cache.subjects[subjectId] || emptySubject());
  }

  function touchSubject(subjectId) {
    const subject = ensureSubject(subjectId);
    subject.lastOpenedAt = now();
    persist();
  }

  function recordAnswer(subjectId, payload = {}) {
    const subject = ensureSubject(subjectId);
    const correct = Boolean(payload.correct);
    const setKey = payload.set || 'unknown';
    const topicKey = payload.topic || '';

    subject.lastActivityAt = now();
    subject.totals.answered += 1;
    if (correct) subject.totals.correct += 1;

    if (!subject.bySet[setKey]) {
      subject.bySet[setKey] = { answered: 0, correct: 0, sessions: 0, bestPercent: 0, lastPercent: 0 };
    }
    subject.bySet[setKey].answered += 1;
    if (correct) subject.bySet[setKey].correct += 1;

    if (topicKey) {
      if (!subject.topics[topicKey]) {
        subject.topics[topicKey] = { answered: 0, correct: 0, set: setKey };
      }
      subject.topics[topicKey].answered += 1;
      if (correct) subject.topics[topicKey].correct += 1;
    }

    persist();
    return getSubject(subjectId);
  }

  function recordSession(subjectId, payload = {}) {
    const subject = ensureSubject(subjectId);
    const setKey = payload.set || 'unknown';
    const total = ensureNumber(payload.total);
    const correct = ensureNumber(payload.correct);
    const percent = ensureNumber(payload.percent);

    subject.lastActivityAt = now();
    subject.totals.sessions += 1;

    if (!subject.bySet[setKey]) {
      subject.bySet[setKey] = { answered: 0, correct: 0, sessions: 0, bestPercent: 0, lastPercent: 0 };
    }
    subject.bySet[setKey].sessions += 1;
    subject.bySet[setKey].lastPercent = percent;
    subject.bySet[setKey].bestPercent = Math.max(subject.bySet[setKey].bestPercent, percent);

    subject.sessions.unshift({
      at: now(),
      set: setKey,
      level: payload.level || 'all',
      correct,
      total,
      percent
    });
    subject.sessions = subject.sessions.slice(0, MAX_SESSIONS);

    persist();
    return getSubject(subjectId);
  }

  function getPreference(key, fallback) {
    return cache.preferences && cache.preferences[key] !== undefined ? cache.preferences[key] : fallback;
  }

  function setPreference(key, value) {
    cache.preferences[key] = value;
    persist();
  }

  function resetSubject(subjectId) {
    delete cache.subjects[subjectId];
    persist();
  }

  function clearAll() {
    cache = emptyCache();
    persist();
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== CACHE_KEY) return;
    cache = readCache();
    emit();
  });

  StudyHub.store = {
    cacheKey: CACHE_KEY,
    getCache,
    getSubject,
    touchSubject,
    recordAnswer,
    recordSession,
    getPreference,
    setPreference,
    resetSubject,
    clearAll,
    subscribe
  };
})();
