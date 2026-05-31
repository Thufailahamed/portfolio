import personal from '@/data/personal';

export default function ResumeHeader() {
  return (
    <div className="corner-brackets" style={{ marginBottom: '28px' }}>
      <div
        className="box-corner"
        style={{
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid var(--border-subtle)',
          overflow: 'hidden',
        }}
      >
        {/* Cell header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #111320 0%, #161830 100%)',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '12px',
              fontWeight: 600,
              color: '#4e9af1',
              letterSpacing: '0.5px',
            }}
          >
            In [0]:
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              color: '#555',
            }}
          >
            resume_header
          </span>
        </div>

        {/* Content */}
        <div
          style={{
            borderLeft: '3px solid var(--accent-blue)',
            padding: '24px 28px',
          }}
        >
          {/* Name with gradient */}
          <h1
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '32px',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #4e9af1 0%, #00d4aa 50%, #a855f7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.5px',
              marginBottom: '6px',
            }}
          >
            {personal.name}
          </h1>

          {/* Roles */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '12px',
            }}
          >
            {personal.roles.map((role) => (
              <span
                key={role}
                className="box-corner-sm"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  color: 'var(--accent-teal)',
                  background: 'rgba(0, 212, 170, 0.08)',
                  border: '1px solid rgba(0, 212, 170, 0.2)',
                  padding: '3px 10px',
                  fontWeight: 500,
                  letterSpacing: '0.3px',
                }}
              >
                {role}
              </span>
            ))}
          </div>

          {/* Bio */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              color: '#a0a0ab',
              lineHeight: 1.7,
              fontWeight: 300,
              marginBottom: '16px',
              maxWidth: '600px',
            }}
          >
            {personal.bio}
          </p>

          {/* Contact row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                color: '#555',
              }}
            >
              {personal.email}
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                color: '#555',
              }}
            >
              {personal.location}
            </span>
            {personal.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11px',
                  color: 'var(--accent-blue)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
