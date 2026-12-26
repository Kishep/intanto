import { Doodle, waitIcon } from '../doodle';
import { useLanguage } from '../i18n/LanguageContext';
import { waits, type WaitId } from './waits';
import styles from './WaitCard.module.css';

interface WaitCardProps {
  id: WaitId;
}

export function WaitCard({ id }: WaitCardProps) {
  const { t } = useLanguage();
  const { name, game, previewProgress } = waits[id];

  return (
    <article className={styles.card}>
      <Doodle
        strokes={waitIcon(id, previewProgress)}
        className={styles.drawing}
      />
      <h2 className={styles.name}>{t(name)}</h2>
      <p className={styles.game}>{t(game)}</p>
    </article>
  );
}
