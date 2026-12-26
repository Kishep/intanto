import { ellipse, mixColor, type Stroke } from "./stroke";

export type WaitIconId = "tea" | "moka" | "egg" | "pasta";

//I disegni delle quattro attese, in funzione del tempo gia' passato (0 = inizio, 1 = pronto).
const icons: Record<WaitIconId, (progress: number) => readonly Stroke[]> = {
  tea: (p) => [
    [
      "M22 48L25 84Q26 89 32 89L60 89Q66 89 67 84L70 48Z",
      mixColor("#f6f1dc", "#b4581c", Math.min(1, p * 1.1)),
      0,
    ],
    ["M38 60L55 60L55 79L38 79Z", "#fff", 2.4],
    ["M46 60L45 32Q48 16 64 15", 0, 2.4],
    ["M64 8L80 11L77 25L62 22Z", "#ff5d47", 2.6],
    ["M20 36L24 84Q25 92 33 92L59 92Q67 92 68 84L72 36"],
    [ellipse(46, 36, 26, 6)],
    ["M71 46Q92 44 88 61Q85 75 69 74"],
    ["M32 24Q28 18 32 12Q36 6 32 0M22 22Q18 17 22 11", 0, 2.4],
  ],
  moka: (p) => {
    const y = 53 - 28 * p,
      x = 22 + ((y - 22) / 32) * 6;
    return [
      ["M28 54L22 22L72 22L66 54Z", "#fff"],
      ...(p > 0.02
        ? [[`M28 53L${x} ${y}L${94 - x} ${y}L66 53Z`, "#7a4a28", 2.2] as Stroke]
        : []),
      ["M21 22Q47 6 73 22Z", "#ddd8cf"],
      [ellipse(47, 8, 4), "#1c1b1a"],
      ["M22 24L11 19L25 38", "#ddd8cf"],
      ["M72 24L91 25L87 60L80 60L82 36L70 35", "#1c1b1a"],
      ["M28 54L66 54L69 61L25 61Z", "#ddd8cf"],
      ["M25 61L21 93L73 93L69 61Z", "#ddd8cf"],
      ["M40 62L38 92M55 62L57 92", 0, 2.4],
      ["M12 16Q6 10 11 4", 0, 2.4],
    ];
  },
  egg: (p) => [
    [
      "M50 6C72 6 87 44 87 62C87 83 70 95 50 95C30 95 13 83 13 62C13 44 28 6 50 6Z",
      "#fff",
    ],
    [
      p < 0.35
        ? "M30 60C30 48 40 42 50 42C62 42 71 50 71 61C71 72 64 73 62 80C60 87 54 86 53 80C44 82 30 74 30 60Z"
        : ellipse(50, 61, 20),
      mixColor("#ff9a1f", "#ffdf6b", p),
    ],
    ["M38 58Q40 50 48 49", 0, 2.2],
    ["M24 50Q28 32 36 22", 0, 2.2],
  ],
  pasta: (p) => {
    const h = 1 - p,
      t = (y: number) => 50 - (50 - y) * h;
    return [
      ...(p < 0.93
        ? (
            [
              [24, 0],
              [33, -3],
              [42, 2],
              [51, -4],
              [60, 1],
              [70, -2],
            ] as const
          ).map(([x, y]): Stroke => [
            `M${50 + (x - 50) * 0.7} 52L${50 + (x - 50) * (0.7 + 0.75 * h)} ${t(y)}`,
            0,
            3.4,
          ])
        : []),
      [ellipse(50, 47, 37, 7), p > 0.3 ? "#fff0b8" : "#dff1f7"],
      ...(p > 0.3
        ? [["M24 47Q30 42 36 47T48 47T60 47T74 46", 0, 2.4] as Stroke]
        : []),
      [
        "M13 48L17 87Q18 95 26 95L74 95Q82 95 83 87L87 48Q50 62 13 48Z",
        "#ff5d47",
      ],
      ["M15 58L3 57L4 68L17 69M85 58L97 57L96 68L83 69", 0, 3.4],
      ["M28 70L30 84", 0, 2.4],
    ];
  },
};

//Arrotonda al 2%: il disegno cambia al massimo 50 volte, non a ogni battito del timer.
export const waitIcon = (id: WaitIconId, progress: number) =>
  icons[id](Math.round(progress * 50) / 50);
