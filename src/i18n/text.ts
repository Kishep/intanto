export type Language = 'it' | 'en';

/** Un testo esiste sempre in tutte le lingue: se ne manca una, TypeScript non compila. */
export type Text = Readonly<Record<Language, string>>;
