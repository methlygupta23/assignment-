import { useEffect } from 'react';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title ? `${title} — Lexicon` : 'Lexicon — Ten texts in. One sharp analysis out.';
  }, [title]);
}
