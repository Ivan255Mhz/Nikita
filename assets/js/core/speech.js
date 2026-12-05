'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};

  function isSupported() {
    return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  }

  function speak(text, lang, rate) {
    if (!isSupported() || !text) return false;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang || 'ru-RU';
    utterance.rate = typeof rate === 'number' ? rate : 0.85;
    const voices = window.speechSynthesis.getVoices();
    const language = utterance.lang.toLowerCase().split('-')[0];
    const voice = voices.find((item) => item.lang && item.lang.toLowerCase().startsWith(language));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
    return true;
  }

  if (!isSupported()) {
    document.documentElement.classList.add('no-speech');
  } else {
    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-speak]');
      if (!button) return;
      const lang = button.getAttribute('data-speak-lang') || button.getAttribute('data-lang') || 'ru-RU';
      speak(button.getAttribute('data-speak'), lang, 0.84);
    });
  }

  StudyHub.speech = { isSupported, speak };
})();
