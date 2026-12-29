import { useEffect } from 'react';

/** Set the document title for each page. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
