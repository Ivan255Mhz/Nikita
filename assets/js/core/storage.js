'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  const CACHE_KEY = 'polka.cache.v1';
  const SCHEMA_VERSION = 1;
  const MAX_SESSIONS = 12;
  const MAX_CUSTOM_SUBJECTS = 24;
  const TONES = ['clay', 'blue', 'green', 'teal', 'amber', 'violet', 'rose'];
  const LANGUAGE_LEVELS = ['start', 'basic', 'medium', 'advanced'];
  const LANGUAGE_GOALS = ['travel', 'work', 'study', 'self'];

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
        difficulty: 'all',
        language: '',
        languageProfiles: {},
        courseDifficulty: {}
      },
      subjects: {},
      customSubjects: []
    };
  }

  function normalizeCustomSubject(raw) {
    if (!raw || typeof raw !== 'object') return null;
    if (typeof raw.id !== 'string' || !raw.id.startsWith('custom-')) return null;

    const title = String(raw.title || '').trim().slice(0, 48);
    if (!title) return null;

    const tone = TONES.includes(raw.tone) ? raw.tone : 'clay';
    const description = String(raw.description || '').trim().slice(0, 140);

    return {
      id: raw.id,
      title,
      description: description || 'Материалы пока не добавлены.',
      icon: String(raw.icon || '').trim().slice(0, 3) || title.charAt(0).toUpperCase(),
      tone,
      createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now()
    };
  }

  function normalizeLanguageProfile(raw) {
    const profile = raw && typeof raw === 'object' ? raw : {};
    return {
      level: LANGUAGE_LEVELS.includes(profile.level) ? profile.level : 'start',
      goal: LANGUAGE_GOALS.includes(profile.goal) ? profile.goal : 'self'
    };
  }

  function normalizeLanguageProfiles(raw) {
    const profiles = {};
    if (!raw || typeof raw !== 'object') return profiles;
    Object.keys(raw).forEach((id) => {
      if (!/^[a-z]{2}$/.test(id)) return;
      profiles[id] = normalizeLanguageProfile(raw[id]);
    });
    return profiles;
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

    const customSubjects = Array.isArray(raw.customSubjects)
      ? raw.customSubjects.map(normalizeCustomSubject).filter(Boolean).slice(0, MAX_CUSTOM_SUBJECTS)
      : [];

    return {
      version: SCHEMA_VERSION,
      createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : base.createdAt,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : base.updatedAt,
      preferences: {
        difficulty: raw.preferences && raw.preferences.difficulty ? raw.preferences.difficulty : 'all',
        language: raw.preferences && typeof raw.preferences.language === 'string' ? raw.preferences.language : '',
        languageProfiles: normalizeLanguageProfiles(raw.preferences && raw.preferences.languageProfiles),
        courseDifficulty: raw.preferences && raw.preferences.courseDifficulty && typeof raw.preferences.courseDifficulty === 'object'
          ? { ...raw.preferences.courseDifficulty }
          : {}
      },
      subjects,
      customSubjects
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

  function getCustomSubjects() {
    return JSON.parse(JSON.stringify(cache.customSubjects || []));
  }

  function findCustomSubject(subjectId) {
    const found = (cache.customSubjects || []).find((subject) => subject.id === subjectId);
    return found ? JSON.parse(JSON.stringify(found)) : null;
  }

  function addCustomSubject(payload = {}) {
    const title = String(payload.title || '').trim().slice(0, 48);
    if (!title) return { ok: false, error: 'empty-title' };
    if ((cache.customSubjects || []).length >= MAX_CUSTOM_SUBJECTS) {
      return { ok: false, error: 'limit' };
    }

    const normalizedTitle = title.toLocaleLowerCase('ru');
    const duplicate = (cache.customSubjects || []).some(
      (subject) => subject.title.toLocaleLowerCase('ru') === normalizedTitle
    );
    if (duplicate) return { ok: false, error: 'duplicate' };

    const subject = normalizeCustomSubject({
      id: 'custom-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
      title,
      description: payload.description,
      icon: payload.icon || title.charAt(0).toUpperCase(),
      tone: payload.tone,
      createdAt: now()
    });

    if (!subject) return { ok: false, error: 'invalid' };

    cache.customSubjects = cache.customSubjects || [];
    cache.customSubjects.push(subject);
    persist();
    return { ok: true, subject: JSON.parse(JSON.stringify(subject)) };
  }

  function removeCustomSubject(subjectId) {
    const before = (cache.customSubjects || []).length;
    cache.customSubjects = (cache.customSubjects || []).filter((subject) => subject.id !== subjectId);
    if (cache.customSubjects.length === before) return false;
    persist();
    return true;
  }

  function getLanguageProfile(languageId) {
    const profiles = cache.preferences && cache.preferences.languageProfiles;
    return normalizeLanguageProfile(profiles && profiles[languageId]);
  }

  function setLanguageProfile(languageId, patch = {}) {
    if (!/^[a-z]{2}$/.test(languageId)) return normalizeLanguageProfile({});
    const current = getLanguageProfile(languageId);
    const next = normalizeLanguageProfile({ ...current, ...patch });
    cache.preferences.languageProfiles = cache.preferences.languageProfiles || {};
    cache.preferences.languageProfiles[languageId] = next;
    persist();
    return next;
  }

  function getCourseDifficulty(courseId, fallback) {
    const values = cache.preferences && cache.preferences.courseDifficulty;
    return values && values[courseId] ? values[courseId] : (fallback || 'all');
  }

  function setCourseDifficulty(courseId, level) {
    cache.preferences.courseDifficulty = cache.preferences.courseDifficulty || {};
    cache.preferences.courseDifficulty[courseId] = level;
    persist();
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
    getCustomSubjects,
    findCustomSubject,
    addCustomSubject,
    removeCustomSubject,
    getLanguageProfile,
    setLanguageProfile,
    getCourseDifficulty,
    setCourseDifficulty,
    getPreference,
    setPreference,
    resetSubject,
    clearAll,
    subscribe
  };
})();
