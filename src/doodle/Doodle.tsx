import styles from "./Doodle.module.css";
import { INK, type Stroke } from "./stroke";
import { wobble } from "./wobble";

interface LayerProps {
  strokes: readonly Stroke[];
  seed: number;
  className?: string;
}

function Layer({ strokes, seed, className }: LayerProps) {
  return (
    <g className={className}>
      {strokes.map(([d, fill, width = 3], i) => (
        // L'indice va bene come key: l'elenco dei tratti non viene mai riordinato.
        <g key={i}>
          {fill && (
            <path
              d={wobble(d, 5, 0.6)}
              fill={fill}
              transform={fill === "#fff" ? undefined : "translate(1.8 1.8)"}
            />
          )}
          {width > 0 && (
            <path
              d={wobble(d, seed)}
              fill="none"
              stroke={INK}
              strokeWidth={width}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </g>
      ))}
    </g>
  );
}

interface DoodleProps {
  strokes: readonly Stroke[];
  /** Alterna due versioni del disegno, cosi' la linea sembra vibrare. */
  boil?: boolean;
  viewBox?: string;
  className?: string;
}

/** Disegno decorativo: il significato lo da' sempre il testo accanto, quindi e' nascosto agli screen reader. */
export function Doodle({
  strokes,
  boil = false,
  viewBox = "-2 -4 104 104",
  className,
}: DoodleProps) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={`${styles.doodle} ${className ?? ''}`}>
      <Layer
        strokes={strokes}
        seed={1}
        className={boil ? styles.frameA : undefined}
      />
      {boil && <Layer strokes={strokes} seed={2.4} className={styles.frameB} />}
    </svg>
  );
}
