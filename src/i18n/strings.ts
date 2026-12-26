import type { Text } from './text';

export const strings = {
  title: { it: 'Intanto che aspetti', en: 'While you wait' },
  question: { it: 'Cosa stiamo aspettando oggi?', en: 'What are we waiting for today?' },
  language: { it: 'Lingua', en: 'Language' },
  minuteLess: { it: 'un minuto in meno', en: 'one minute less' },
  minuteMore: { it: 'un minuto in più', en: 'one minute more' },
  exit: { it: 'Esci', en: 'Exit' },
  giveUp: { it: 'Lasci perdere?', en: 'Giving up?' },
  timerStops: { it: 'Il timer si spegne.', en: 'The timer will stop.' },
  stay: { it: 'Resto', en: 'Stay' },
  leave: { it: 'Esco', en: 'Leave' },
  ready: { it: 'È pronto, vai!', en: 'It’s ready, go!' },
  stopAlarm: { it: 'Tocca per spegnere la sveglia', en: 'Tap to stop the alarm' },
  loading: { it: 'Apparecchio il gioco…', en: 'Setting up the game…' },
  gameCrashed: {
    it: 'Il gioco si è rotto, ma il timer continua.',
    en: 'The game broke, but the timer is still running.',
  },
  retry: { it: 'Riprova', en: 'Try again' },
  undo: { it: 'Annulla', en: 'Undo' },
  pen: { it: 'Penna', en: 'Pen' },
} satisfies Record<string, Text>;
