import { useCallback, useState } from 'react';

function read<T>(key: string, isValid: (value: unknown) => value is T): T | undefined {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return undefined;
    const value: unknown = JSON.parse(raw);
    return isValid(value) ? value : undefined;
  } catch {
    // Storage bloccato o JSON rovinato: si riparte dal valore iniziale.
    return undefined;
  }
}

/** Come useState, ma il valore resta salvato nel browser. Se quello salvato non e' valido, usa initial. */
export function useLocalStorage<T>(
  key: string,
  initial: () => T,
  isValid: (value: unknown) => value is T,
): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => read(key, isValid) ?? initial());

  const save = useCallback(
    (next: T) => {
      setValue(() => next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Storage pieno o bloccato: il valore vale comunque fino alla chiusura della pagina.
      }
    },
    [key],
  );

  return [value, save];
}
