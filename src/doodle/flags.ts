import type { Stroke } from "./stroke";

export const flags: Record<"it" | "en", readonly Stroke[]> = {
  it: [
    ["M8 22L36 22L36 78L8 78Z", "#3fa65a", 0],
    ["M36 22L64 22L64 78L36 78Z", "#fff", 0],
    ["M64 22L92 22L92 78L64 78Z", "#ff5d47", 0],
    ["M8 22L92 22L92 78L8 78Z"],
    ["M36 22L36 78M64 22L64 78", 0, 2.4],
  ],
  en: [
    ["M8 22L92 22L92 78L8 78Z", "#2f62b5", 0],
    ["M8 22L18 22L92 70L92 78L82 78L8 30Z", "#fff", 0],
    ["M92 22L82 22L8 70L8 78L18 78L92 30Z", "#fff", 0],
    ["M41 22L59 22L59 78L41 78Z", "#fff", 0],
    ["M8 41L92 41L92 59L8 59Z", "#fff", 0],
    ["M44 22L54 22L54 78L44 78Z", "#ff5d47", 0],
    ["M8 44L92 44L92 54L8 54Z", "#ff5d47", 0],
    ["M8 22L92 22L92 78L8 78Z"],
  ],
};
