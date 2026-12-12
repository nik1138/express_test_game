// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'express-test-game-theme',
  language: 'express-test-game-language',
  questionMode: 'express-test-game-question-mode',
  questionTopics: 'express-test-game-question-topics',
  gameMode: 'express-test-game-game-mode',
  timer: 'express-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
