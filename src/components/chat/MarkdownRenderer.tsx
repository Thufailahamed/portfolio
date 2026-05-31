'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const components: Components = {
    h1: ({ children }) => (
      <h1
        style={{
          color: '#4e9af1',
          fontSize: '18px',
          fontWeight: 700,
          margin: '16px 0 8px',
          fontFamily: "'Inter', sans-serif",
          borderBottom: '1px solid rgba(78,154,241,0.2)',
          paddingBottom: '6px',
        }}
      >
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2
        style={{
          color: '#4e9af1',
          fontSize: '16px',
          fontWeight: 600,
          margin: '14px 0 6px',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        style={{
          color: '#4e9af1',
          fontSize: '14px',
          fontWeight: 600,
          margin: '12px 0 4px',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p
        style={{
          color: '#c8ccd4',
          fontSize: '13px',
          lineHeight: '1.7',
          margin: '6px 0',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {children}
      </p>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: '#4e9af1', textDecoration: 'none' }}
        onMouseEnter={(e) => { e.currentTarget.style.textDecoration = 'underline'; }}
        onMouseLeave={(e) => { e.currentTarget.style.textDecoration = 'none'; }}
      >
        {children}
      </a>
    ),
    code: ({ className, children }) => {
      const isBlock = className?.includes('language-');
      if (isBlock) {
        return (
          <code
            className={className}
            style={{
              display: 'block',
              background: '#0c0e16',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '4px',
              padding: '12px 16px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '12px',
              lineHeight: '1.6',
              color: '#e0e0e0',
              overflowX: 'auto',
              margin: '8px 0',
            }}
          >
            {children}
          </code>
        );
      }
      return (
        <code
          style={{
            background: 'rgba(78,154,241,0.1)',
            color: '#4e9af1',
            padding: '2px 6px',
            borderRadius: '3px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
          }}
        >
          {children}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre
        style={{
          background: '#0c0e16',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '4px',
          padding: '12px 16px',
          margin: '8px 0',
          overflowX: 'auto',
        }}
      >
        {children}
      </pre>
    ),
    ul: ({ children }) => (
      <ul
        style={{
          paddingLeft: '20px',
          color: '#c8ccd4',
          fontSize: '13px',
          lineHeight: '1.7',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol
        style={{
          paddingLeft: '20px',
          color: '#c8ccd4',
          fontSize: '13px',
          lineHeight: '1.7',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li style={{ marginBottom: '4px' }}>{children}</li>
    ),
    blockquote: ({ children }) => (
      <blockquote
        style={{
          borderLeft: '3px solid #4e9af1',
          paddingLeft: '12px',
          margin: '8px 0',
          color: '#888',
        }}
      >
        {children}
      </blockquote>
    ),
    strong: ({ children }) => (
      <strong style={{ color: '#e0e0e0', fontWeight: 600 }}>{children}</strong>
    ),
    em: ({ children }) => (
      <em style={{ color: '#a855f7' }}>{children}</em>
    ),
    hr: () => (
      <hr
        style={{
          border: 'none',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          margin: '12px 0',
        }}
      />
    ),
  };

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  );
}
