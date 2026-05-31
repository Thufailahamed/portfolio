interface SectionHeaderProps {
  cellNumber: number;
  title: string;
  comment?: string;
}

export default function SectionHeader({ cellNumber, title, comment }: SectionHeaderProps) {
  return (
    <div style={{ marginBottom: '20px' }}>
      {comment && (
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            color: '#6a9955',
            marginBottom: '4px',
            letterSpacing: '0.3px',
          }}
        >
          // {comment}
        </div>
      )}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px',
          color: '#4e9af1',
          fontWeight: 600,
          letterSpacing: '0.5px',
          marginBottom: '6px',
        }}
      >
        In [{cellNumber}]:
      </div>
      <h2
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '24px',
          fontWeight: 600,
          color: '#e4e4e7',
          margin: 0,
          letterSpacing: '-0.3px',
        }}
      >
        {title}
      </h2>
    </div>
  );
}
