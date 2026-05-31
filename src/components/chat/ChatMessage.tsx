'use client';

import type { ChatMessage as ChatMessageType } from '@/types';
import MarkdownRenderer from './MarkdownRenderer';

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const time = new Date(message.timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (isUser) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '12px',
        }}
      >
        <div
          style={{
            maxWidth: '75%',
            background: 'rgba(78,154,241,0.12)',
            border: '1px solid rgba(78,154,241,0.2)',
            borderRadius: '4px',
            padding: '10px 14px',
            clipPath:
              'polygon(6px 0%, calc(100% - 2px) 0%, 100% 6px, 100% calc(100% - 2px), calc(100% - 6px) 100%, 2px 100%, 0% calc(100% - 6px), 0% 2px)',
          }}
        >
          <div
            style={{
              color: '#e0e0e0',
              fontSize: '13px',
              lineHeight: '1.6',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {message.content}
          </div>
          <div
            style={{
              color: '#555',
              fontSize: '10px',
              fontFamily: "'JetBrains Mono', monospace",
              marginTop: '6px',
              textAlign: 'right',
            }}
          >
            {time}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-start',
        marginBottom: '12px',
      }}
    >
      <div
        style={{
          maxWidth: '85%',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderLeft: '3px solid #00d4aa',
          borderRadius: '4px',
          padding: '10px 14px',
          clipPath:
            'polygon(6px 0%, calc(100% - 2px) 0%, 100% 6px, 100% calc(100% - 2px), calc(100% - 6px) 100%, 2px 100%, 0% calc(100% - 6px), 0% 2px)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
          <span
            style={{
              color: '#00d4aa',
              fontSize: '11px',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
            }}
          >
            AI Assistant
          </span>
        </div>
        <MarkdownRenderer content={message.content} />
        <div
          style={{
            color: '#555',
            fontSize: '10px',
            fontFamily: "'JetBrains Mono', monospace",
            marginTop: '6px',
          }}
        >
          {time}
        </div>
      </div>
    </div>
  );
}
