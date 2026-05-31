'use client';

import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ResumeHeader from '@/components/resume/ResumeHeader';
import TimelineSection from '@/components/resume/TimelineSection';
import SkillMatrix from '@/components/resume/SkillMatrix';
import DownloadButton from '@/components/resume/DownloadButton';
import experiences from '@/data/experience';
import education from '@/data/education';
import achievements from '@/data/achievements';
import skillData from '@/data/skills';

export default function ResumePage() {
  const timelineItems = experiences.map((exp) => ({
    title: exp.title,
    subtitle: `${exp.company} — ${exp.location}`,
    period: exp.period,
    description: exp.bullets.join('\n'),
    accent: exp.accent,
  }));

  const educationItems = education.map((edu) => ({
    title: edu.data.degree,
    subtitle: edu.data.institution,
    period: edu.data.period,
    description: edu.data.cgpa ? `CGPA: ${edu.data.cgpa}` : `Result: ${edu.data.result}`,
    accent: '#00d4aa',
  }));

  return (
    <div style={{ maxWidth: "1040px", margin: "0 auto", padding: "24px 20px 60px" }}>
      <Breadcrumbs />

      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '8px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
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
            {'[0]'} notebook.resume
          </div>
          <h1
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '28px',
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.5px',
            }}
          >
            Resume
          </h1>
        </div>
        <DownloadButton />
      </div>

      {/* Header cell */}
      <ResumeHeader />

      {/* Experience cell */}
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
              In [1]:
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: '#555',
              }}
            >
              experience_timeline
            </span>
          </div>
          <div
            style={{
              borderLeft: '3px solid var(--accent-purple)',
              padding: '20px 24px',
            }}
          >
            <TimelineSection title="Experience" items={timelineItems} />
          </div>
        </div>
      </div>

      {/* Education cell */}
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
              In [2]:
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: '#555',
              }}
            >
              education
            </span>
          </div>
          <div
            style={{
              borderLeft: '3px solid var(--accent-teal)',
              padding: '20px 24px',
            }}
          >
            <TimelineSection title="Education" items={educationItems} />
          </div>
        </div>
      </div>

      {/* Skills cell */}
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
              In [3]:
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: '#555',
              }}
            >
              skills_matrix
            </span>
          </div>
          <div
            style={{
              borderLeft: '3px solid var(--accent-blue)',
              padding: '20px 24px',
            }}
          >
            <SkillMatrix skills={skillData} />
          </div>
        </div>
      </div>

      {/* Achievements cell */}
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
              In [4]:
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: '#555',
              }}
            >
              achievements
            </span>
          </div>
          <div
            style={{
              borderLeft: '3px solid var(--accent-orange)',
              padding: '20px 24px',
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: '#555',
                fontWeight: 600,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '14px',
              }}
            >
              {'# achievements'}
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '10px',
              }}
            >
              {achievements.map((ach) => (
                <div
                  key={ach.title}
                  className="box-corner-sm"
                  style={{
                    background: 'rgba(14, 16, 24, 0.5)',
                    border: '1px solid',
                    borderColor: `${ach.color}22`,
                    borderLeft: `3px solid ${ach.color}`,
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                  }}
                >
                  <span style={{ fontSize: '16px', lineHeight: 1, flexShrink: 0, marginTop: '2px' }}>
                    {ach.emoji}
                  </span>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '12px',
                        color: '#e0e0e0',
                        fontWeight: 500,
                        marginBottom: '3px',
                      }}
                    >
                      {ach.title}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '11px',
                        color: '#71717a',
                        fontWeight: 300,
                        lineHeight: 1.4,
                      }}
                    >
                      {ach.subtitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
