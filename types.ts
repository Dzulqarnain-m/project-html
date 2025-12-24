export interface Template {
  id: string;
  name: string;
  category: string;
  content: string; // HTML content with {{placeholders}}
}

export type FormData = Record<string, string>;
