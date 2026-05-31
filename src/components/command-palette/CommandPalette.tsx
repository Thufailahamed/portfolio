'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Fuse from 'fuse.js';
import navigation from '@/data/navigation';
import projects from '@/data/projects';
import blogPosts from '@/data/blog-posts';
import { useCommandPalette } from '@/providers/CommandPaletteProvider';

interface SearchItem {
  id: string;
  label: string;
  description: string;
  category: string;
  href: string;
  keywords: string[];
}

const allItems: SearchItem[] = [
  ...navigation.map((n) => ({
    id: `page-${n.href}`,
    label: n.label,
    description: n.description,
    category: 'Pages',
    href: n.href,
    keywords: n.keywords,
  })),
  ...projects.map((p) => ({
    id: `project-${p.slug}`,
    label: p.title,
    description: p.description,
    category: 'Projects',
    href: `/projects/${p.slug}`,
    keywords: [...p.tags, p.category, p.client || ''],
  })),
  ...blogPosts.map((b) => ({
    id: `blog-${b.slug}`,
    label: b.title,
    description: b.excerpt,
    category: 'Blog',
    href: `/blog/${b.slug}`,
    keywords: [...b.tags],
  })),
];

const fuse = new Fuse(allItems, {
  keys: ['label', 'description', 'keywords'],
  threshold: 0.4,
  includeScore: true,
});

export default function CommandPalette() {
  const { isOpen, close } = useCommandPalette();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = query.trim()
    ? fuse.search(query).map((r) => r.item)
    : allItems.slice(0, 12);

  const categories = [...new Set(results.map((r) => r.category))];

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleSelect = (href: string) => {
    close();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      handleSelect(results[selectedIndex].href);
    } else if (e.key === 'Escape') {
      close();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={close}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '15vh',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        style={{
          width: '90%',
          maxWidth: '560px',
          background: 'rgba(14, 16, 24, 0.97)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(78, 154, 241, 0.1)',
          fontFamily: "'JetBrains Mono', monospace",
          clipPath: 'polygon(10px 0%, calc(100% - 10px) 0%, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px), 0% 10px)',
        }}
      >
        {/* Search input */}
        <div style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <span style={{ color: '#4e9af1', marginRight: '10px', fontSize: '14px' }}>⌘</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, blog..."
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#e0e0e0',
              fontSize: '13px',
              fontFamily: 'inherit',
              width: '100%',
            }}
          />
          <span style={{ color: '#444', fontSize: '10px', marginLeft: '8px', whiteSpace: 'nowrap' }}>ESC to close</span>
        </div>

        {/* Results */}
        <div style={{ maxHeight: '340px', overflowY: 'auto', padding: '8px 0' }}>
          {categories.map((cat) => {
            const catItems = results.filter((r) => r.category === cat);
            return (
              <div key={cat}>
                <div style={{ padding: '6px 16px 4px', fontSize: '10px', color: '#555', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {cat}
                </div>
                {catItems.map((item) => {
                  const globalIndex = results.indexOf(item);
                  const isSelected = globalIndex === selectedIndex;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelect(item.href)}
                      onMouseEnter={() => setSelectedIndex(globalIndex)}
                      style={{
                        padding: '8px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'pointer',
                        background: isSelected ? 'rgba(78, 154, 241, 0.1)' : 'transparent',
                        borderLeft: isSelected ? '2px solid #4e9af1' : '2px solid transparent',
                        transition: 'all 0.1s ease',
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ color: isSelected ? '#fff' : '#ccc', fontSize: '12px', fontWeight: 500 }}>{item.label}</div>
                        <div style={{ color: '#666', fontSize: '10px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.description}</div>
                      </div>
                      <span style={{ color: '#333', fontSize: '10px', flexShrink: 0 }}>{item.href}</span>
                    </div>
                  );
                })}
              </div>
            );
          })}
          {results.length === 0 && (
            <div style={{ padding: '20px 16px', textAlign: 'center', color: '#555', fontSize: '12px' }}>
              No results for &quot;{query}&quot;
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '8px 16px', display: 'flex', gap: '12px', fontSize: '10px', color: '#444' }}>
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
