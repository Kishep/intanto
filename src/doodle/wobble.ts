const SVG_NS = "http://www.w3.org/2000/svg";
const cache = new Map<string, string>();

/**
 * Ridisegna un tracciato SVG come se fosse fatto a mano: lo campiona ogni 4 unita' e sposta
 * ogni punto con un rumore regolare. Stesso seed = stesso disegno, quindi il risultato si puo'
 * tenere in cache e il componente che lo usa resta puro.
 */
export function wobble(d: string, seed = 1, amount = 0.9): string {
  const key = `${d}|${seed}|${amount}`;
  const cached = cache.get(key);
  if (cached !== undefined) return cached;

  const result = d
    .split(/(?=M)/)
    .map((part) => wobbleSubpath(part, seed, amount))
    .join("");
  cache.set(key, result);
  return result;
}

function wobbleSubpath(d: string, seed: number, amount: number): string {
  const path = document.createElementNS(SVG_NS, "path");
  // jsdom (usato nei test) non sa misurare i tracciati: in quel caso si tiene l'originale.
  if (typeof path.getTotalLength !== "function") return d;
  path.setAttribute("d", d);

  const length = path.getTotalLength();
  const steps = Math.max(3, Math.round(length / 4));
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const at = (length * i) / steps;
    const { x, y } = path.getPointAtLength(at);
    const a = at * 0.13 + seed * 2.1;
    return {
      x: x + amount * (Math.sin(a) + 0.5 * Math.sin(a * 2.7 + seed)),
      y: y + amount * (Math.cos(a * 1.2 + seed * 3) + 0.5 * Math.sin(a * 2.3)),
    };
  });

  const f = (n: number) => n.toFixed(1);
  return points.reduce((out, p, i) => {
    if (i === 0) return `M${f(p.x)},${f(p.y)}`;
    const next = points[i + 1];
    if (!next) return `${out}L${f(p.x)},${f(p.y)}`;
    return `${out}Q${f(p.x)},${f(p.y)} ${f((p.x + next.x) / 2)},${f((p.y + next.y) / 2)}`;
  }, "");
}
