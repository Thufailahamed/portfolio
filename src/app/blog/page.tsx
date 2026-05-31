'use client';

import { useState, useMemo } from 'react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BlogCard from '@/components/blog/BlogCard';
import TagList from '@/components/blog/TagList';
import blogPosts from '@/data/blog-posts';

export default function BlogPage() {
  const [activeTag, setActiveTag] = useState('');
  const [search, setSearch] = useState('');

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    blogPosts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, []);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesTag = !activeTag || post.tags.includes(activeTag);
      const matchesSearch =
        !search ||
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchesTag && matchesSearch;
    });
  }, [activeTag, search]);

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '24px 20px 60px' }}>
      <Breadcrumbs />

      {/* Section header */}
      <div style={{ marginBottom: '28px' }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#555',
            fontWeight: 600,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            marginBottom: '8px',
          }}
        >
          {'[0]'} notebook.blog
        </div>
        <h1
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '28px',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.5px',
            marginBottom: '8px',
          }}
        >
          Blog
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px',
            color: '#71717a',
            fontWeight: 300,
            maxWidth: '540px',
            lineHeight: 1.6,
          }}
        >
          Thoughts on AI, deep learning, generative models, and the craft of building intelligent systems.
        </p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          placeholder="$ grep -r <search>..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '400px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            padding: '10px 16px',
            background: 'rgba(14, 16, 24, 0.6)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#e4e4e7',
            outline: 'none',
            borderRadius: '0',
            clipPath:
              'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
            transition: 'border-color 0.3s ease',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'rgba(78, 154, 241, 0.3)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
          }}
        />
      </div>

      {/* Tag filter */}
      <TagList tags={allTags} activeTag={activeTag || undefined} onTagClick={setActiveTag} />

      {/* Post grid */}
      {filteredPosts.length > 0 ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {filteredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div
          className="box-corner-sm"
          style={{
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-subtle)',
            padding: '40px',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
              color: '#555',
            }}
          >
            {'//'} no posts match your query
          </span>
        </div>
      )}
    </div>
  );
}
