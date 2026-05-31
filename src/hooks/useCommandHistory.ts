'use client';

import { useState, useCallback } from 'react';

export function useCommandHistory(maxSize: number = 100) {
  const [history, setHistory] = useState<string[]>([]);
  const [index, setIndex] = useState(-1);

  const push = useCallback(
    (command: string) => {
      setHistory((prev) => {
        const next = [command, ...prev].slice(0, maxSize);
        return next;
      });
      setIndex(-1);
    },
    [maxSize],
  );

  const goUp = useCallback(() => {
    setIndex((prev) => {
      const next = Math.min(prev + 1, history.length - 1);
      return next;
    });
  }, [history.length]);

  const goDown = useCallback(() => {
    setIndex((prev) => {
      const next = Math.max(prev - 1, -1);
      return next;
    });
  }, []);

  const current = index >= 0 && index < history.length ? history[index] : null;

  return { history, push, goUp, goDown, current, index };
}
