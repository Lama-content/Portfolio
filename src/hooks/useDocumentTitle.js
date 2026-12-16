import { useEffect } from 'react';

/**
 * Updates the browser tab title when the component mounts or title changes.
 */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
