'use client';

interface TagListProps {
  tags: string[];
  activeTag?: string;
  onTagClick: (tag: string) => void;
}

export default function TagList({ tags, activeTag, onTagClick }: TagListProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '8px',
        marginBottom: '8px',
        scrollbarWidth: 'thin',
      }}
    >
      <button
        onClick={() => onTagClick('')}
        className="box-corner-sm"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          fontWeight: 500,
          padding: '6px 14px',
          cursor: 'pointer',
          border: '1px solid',
          borderColor: !activeTag ? 'var(--accent-blue)' : 'rgba(255,255,255,0.1)',
          background: !activeTag ? 'rgba(78, 154, 241, 0.12)' : 'rgba(14, 16, 24, 0.5)',
          color: !activeTag ? 'var(--accent-blue)' : '#666',
          transition: 'all 0.2s ease',
          whiteSpace: 'nowrap',
          letterSpacing: '0.3px',
        }}
      >
        all
      </button>
      {tags.map((tag) => {
        const isActive = activeTag === tag;
        return (
          <button
            key={tag}
            onClick={() => onTagClick(tag)}
            className="box-corner-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              fontWeight: 500,
              padding: '6px 14px',
              cursor: 'pointer',
              border: '1px solid',
              borderColor: isActive ? 'var(--accent-teal)' : 'rgba(255,255,255,0.1)',
              background: isActive ? 'rgba(0, 212, 170, 0.12)' : 'rgba(14, 16, 24, 0.5)',
              color: isActive ? 'var(--accent-teal)' : '#666',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
              letterSpacing: '0.3px',
            }}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
