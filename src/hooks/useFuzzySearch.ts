'use client';

import { useState, useMemo } from 'react';
import Fuse from 'fuse.js';

export function useFuzzySearch<T>(
  items: T[],
  keys: string[],
  options?: { threshold?: number },
) {
  const [query, setQuery] = useState('');

  const fuse = useMemo(
    () =>
      new Fuse(items, {
        keys,
        threshold: options?.threshold ?? 0.4,
        includeScore: true,
      }),
    [items, keys, options?.threshold],
  );

  const results = useMemo(() => {
    if (!query.trim()) return items;
    return fuse.search(query).map((r) => r.item);
  }, [query, fuse, items]);

  return { results, query, setQuery };
}
