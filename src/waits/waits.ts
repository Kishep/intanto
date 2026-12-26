import type { Text } from '../i18n/text';

export const WAIT_IDS = ['tea', 'moka', 'egg', 'pasta'] as const;
export type WaitId = (typeof WAIT_IDS)[number];

export interface Wait {
  name: Text;
  game: Text;
  minutes: { default: number; min: number; max: number };
  //Quanto e' avanti la cottura nel disegno della schermata iniziale.
  previewProgress: number;
  status: (progress: number, elapsedMinutes: number) => Text;
}

const t = (it: string, en: string): Text => ({ it, en });

export const waits: Record<WaitId, Wait> = {
  tea: {
    name: t('Tè', 'Tea'),
    game: t('Un tratto solo', 'One single line'),
    minutes: { default: 4, min: 2, max: 8 },
    previewProgress: 0.55,
    status: () => t('in infusione', 'steeping'),
  },
  moka: {
    name: t('Moka', 'Moka pot'),
    game: t('Sale!', 'It’s rising!'),
    minutes: { default: 5, min: 3, max: 10 },
    previewProgress: 0.5,
    status: (p) =>
      p < 0.15
        ? t('fuoco basso', 'low heat')
        : p < 0.6
          ? t('sta salendo', 'rising')
          : t('gorgoglia', 'gurgling'),
  },
  egg: {
    name: t('Uovo sodo', 'Boiled egg'),
    game: t('Uovo a quadretti', 'Egg in squares'),
    minutes: { default: 9, min: 4, max: 12 },
    previewProgress: 0.75,
    status: (_, minutes) =>
      minutes < 3
        ? t('liquido', 'runny')
        : minutes < 5
          ? t('alla coque', 'soft')
          : minutes < 7.5
            ? t('barzotto', 'jammy')
            : t('quasi sodo', 'almost hard'),
  },
  pasta: {
    name: t('Pasta', 'Pasta'),
    game: t('Chi ha scotto la pasta?', 'Who overcooked the pasta?'),
    minutes: { default: 10, min: 5, max: 15 },
    previewProgress: 0.12,
    status: (p) =>
      p < 0.35
        ? t('dura', 'hard')
        : p < 0.8
          ? t('si ammorbidisce', 'softening')
          : t('quasi al dente', 'almost al dente'),
  },
};

export const clampMinutes = (id: WaitId, minutes: number) =>
  Math.min(waits[id].minutes.max, Math.max(waits[id].minutes.min, minutes));
