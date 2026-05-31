'use client';

import { useEffect, useCallback } from 'react';

export function useKeyboardShortcut(
  key: string,
  callback: () => void,
  options: { ctrlKey?: boolean; metaKey?: boolean; preventDefault?: boolean } = {},
) {
  const { ctrlKey = false, metaKey = false, preventDefault = true } = options;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const ctrlOrMeta = ctrlKey || metaKey;
      if (
        e.key.toLowerCase() === key.toLowerCase() &&
        (!ctrlOrMeta || e.ctrlKey || e.metaKey)
      ) {
        if (preventDefault) e.preventDefault();
        callback();
      }
    },
    [key, callback, ctrlKey, metaKey, preventDefault],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
