'use client';

interface EducationEntry {
  comment: string;
  data: Record<string, string>;
}

const entries: EducationEntry[] = [
  {
    comment: '# Education Entry 1',
    data: {
      degree: 'B.Tech Computer Science Engineering',
      institution: 'Vellore Institute of Technology',
      period: '2022–2026',
      cgpa: '9.04 / 10.0',
    },
  },
  {
    comment: '# Education Entry 2',
    data: {
      degree: 'G.C.E Advanced Level',
      institution: 'Zahira College Mawanella, Sri Lanka',
      period: '2020–2022',
      result: 'A, 2B',
    },
  },
];

const highlightValue = (value: string) => {
  // Check if value contains numbers or letter grades
  if (/^\d/.test(value) || /^[AB]/.test(value)) {
    return <span style={{ color: '#b5cea8' }}>&quot;{value}&quot;</span>;
  }
  return <span style={{ color: '#ce9178' }}>&quot;{value}&quot;</span>;
};

export default function EducationCell() {
  return (
    <div style={{ padding: '8px 0' }}>
      {entries.map((entry, i) => (
        <div
          key={i}
          style={{
            border: '1px solid rgba(255,255,255,0.06)',
            borderLeft: '3px solid #00d4aa',
            background: 'rgba(14, 16, 24, 0.5)',
            backdropFilter: 'blur(8px)',
            padding: '12px 16px',
            borderRadius: '0',
            marginBottom: '12px',
            fontSize: '13px',
            fontFamily: "'JetBrains Mono', monospace",
            clipPath:
              'polygon(0% 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0% 100%)',
          }}
        >
          <div style={{ color: '#6a9955', marginBottom: '4px' }}>{entry.comment}</div>
          <div>
            <span style={{ color: '#555' }}>{'{'}</span>
            {Object.entries(entry.data).map(([key, value], j) => (
              <div key={key} style={{ paddingLeft: '16px' }}>
                <span style={{ color: '#569cd6' }}>{key}</span>
                <span style={{ color: '#e0e0e0' }}>: </span>
                {highlightValue(value)}
                {j < Object.entries(entry.data).length - 1 && <span style={{ color: '#e0e0e0' }}>,</span>}
              </div>
            ))}
            <span style={{ color: '#555' }}>{'}'}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
