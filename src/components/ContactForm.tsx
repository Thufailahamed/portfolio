'use client';

import { useState } from 'react';

interface ContactFormProps {
  initialValues?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
  onValuesChange?: (values: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => void;
}

export default function ContactForm({ initialValues, onValuesChange }: ContactFormProps) {
  const [localForm, setLocalForm] = useState({
    name: 'Guest Developer',
    email: 'guest@example.com',
    subject: 'Collaboration Inquiry',
    message: 'Hello Thufail,\nI reviewed your portfolio and would love to collaborate on AI/ML projects.\nLet\'s connect!',
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const form = initialValues || localForm;

  const handleChange = (field: string, value: string) => {
    if (onValuesChange && initialValues) {
      onValuesChange({ ...initialValues, [field]: value });
    } else {
      setLocalForm((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.subject || !form.message) return;
    setSending(true);
    setSuccess(false);
    setTimeout(() => {
      setSending(false);
      setSuccess(true);
    }, 1500);
  };

  const inputStyle: React.CSSProperties = {
    border: 'none',
    background: 'transparent',
    color: '#e0e0e0',
    caretColor: '#4e9af1',
    fontFamily: 'monospace',
    fontSize: 'inherit',
    outline: 'none',
    padding: 0,
    margin: 0,
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    paddingBottom: '2px',
    transition: 'border-color 0.3s ease',
  };

  const lineStyle: React.CSSProperties = {
    fontFamily: 'monospace',
    color: '#e0e0e0',
    lineHeight: 1.8,
    whiteSpace: 'pre',
  };

  const labelStyle: React.CSSProperties = {
    color: '#e0e0e0',
    fontFamily: 'monospace',
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderBottom = '1px solid rgba(78, 154, 241, 0.4)';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderBottom = '1px solid rgba(255,255,255,0.06)';
  };

  const isEnabled = !!(form.name && form.email && form.subject && form.message);
  const isDisabled = sending || !isEnabled;

  return (
    <div
      style={{
        background: 'rgba(14, 16, 24, 0.5)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.06)',
        padding: '24px',
        clipPath:
          'polygon(14px 0%, calc(100% - 14px) 0%, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0% calc(100% - 14px), 0% 14px)',
      }}
    >
      <div style={{ fontFamily: 'monospace', fontSize: '14px' }}>
        <div style={lineStyle}>
          <span style={labelStyle}>{'name'.padEnd(9)}</span>
          {'= '}
          <span style={{ color: '#6a9955' }}>&quot;</span>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="Your name"
            style={{ ...inputStyle, width: '200px' }}
          />
          <span style={{ color: '#6a9955' }}>&quot;</span>
        </div>

        <div style={lineStyle}>
          <span style={labelStyle}>{'email'.padEnd(9)}</span>
          {'= '}
          <span style={{ color: '#6a9955' }}>&quot;</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="you@example.com"
            style={{ ...inputStyle, width: '200px' }}
          />
          <span style={{ color: '#6a9955' }}>&quot;</span>
        </div>

        <div style={lineStyle}>
          <span style={labelStyle}>{'subject'.padEnd(9)}</span>
          {'= '}
          <span style={{ color: '#6a9955' }}>&quot;</span>
          <input
            type="text"
            value={form.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="Topic"
            style={{ ...inputStyle, width: '200px' }}
          />
          <span style={{ color: '#6a9955' }}>&quot;</span>
        </div>

        <div style={lineStyle}>
          <span style={labelStyle}>{'message'.padEnd(9)}</span>
          {'= '}
          <span style={{ color: '#6a9955' }}>{'"""'}</span>
        </div>

        <div style={lineStyle}>
          {'           '}
          <textarea
            value={form.message}
            onChange={(e) => handleChange('message', e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="  Your message..."
            style={{
              ...inputStyle,
              width: '300px',
              minHeight: '80px',
              resize: 'vertical',
            }}
          />
        </div>

        <div style={lineStyle}>
          {'           '}
          <span style={{ color: '#6a9955' }}>{'"""'}</span>
        </div>

        <div style={{ ...lineStyle, marginTop: '12px' }}>
          <span style={{ color: '#569cd6' }}>thufail.inbox</span>
          <span style={{ color: '#dcdcaa' }}>.send</span>
          <span style={{ color: '#e0e0e0' }}>(</span>
          <span style={{ color: '#9cdcfe' }}>name</span>
          <span style={{ color: '#e0e0e0' }}>, </span>
          <span style={{ color: '#9cdcfe' }}>email</span>
          <span style={{ color: '#e0e0e0' }}>, </span>
          <span style={{ color: '#9cdcfe' }}>subject</span>
          <span style={{ color: '#e0e0e0' }}>, </span>
          <span style={{ color: '#9cdcfe' }}>message</span>
          <span style={{ color: '#e0e0e0' }}>)</span>
          <span style={{ color: '#6a9955' }}>  # </span>
          <button
            onClick={handleSubmit}
            disabled={isDisabled}
            style={{
              background: 'none',
              border: 'none',
              color: isDisabled ? '#6a9955' : '#4e9af1',
              textShadow: isDisabled
                ? 'none'
                : '0 0 8px rgba(78, 154, 241, 0.4)',
              cursor: isDisabled ? 'default' : 'pointer',
              fontFamily: 'monospace',
              fontSize: 'inherit',
              padding: 0,
              textDecoration: isEnabled && !sending ? 'underline' : 'none',
            }}
          >
            {sending ? 'Sending...' : '▶ Run to send'}
          </button>
        </div>

        {success && (
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: '13px',
              color: '#00d4aa',
              textShadow: '0 0 10px rgba(0, 212, 170, 0.3)',
              marginTop: '12px',
              lineHeight: 1.8,
            }}
          >
            {'[1]'} {'✓'} Message delivered successfully. Response time: ~24h
          </div>
        )}
      </div>
    </div>
  );
}
