export const INK = "#1c1b1a";

/** Un tratto: tracciato SVG, riempimento (0 = nessuno), spessore della linea (0 = senza contorno). */
export type Stroke = readonly [d: string, fill?: string | 0, width?: number];

export const ellipse = (x: number, y: number, rx: number, ry = rx) =>
  `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;

/** Mescola due colori esadecimali: t = 0 da' il primo, t = 1 il secondo. */
export function mixColor(from: string, to: string, t: number): string {
  const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  return (
    "#" +
    [1, 3, 5]
      .map((i) => Math.round(channel(from, i) * (1 - t) + channel(to, i) * t))
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("")
  );
}
