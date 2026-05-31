'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import type { ChatMessage } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import ChatMessageComponent from './ChatMessage';
import ChatInput from './ChatInput';

export default function ChatWindow() {
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>('chat-history', []);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = useCallback(
    async (content: string) => {
      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}-user`,
        role: 'user',
        content,
        timestamp: Date.now(),
      };

      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now()}-ai`,
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
      };

      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setIsLoading(true);

      try {
        abortRef.current = new AbortController();

        const apiMessages = updatedMessages.map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: apiMessages }),
          signal: abortRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error('No readable stream');

        const decoder = new TextDecoder();
        let accumulated = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          accumulated += chunk;

          setMessages([
            ...updatedMessages,
            { ...assistantMessage, content: accumulated },
          ]);
        }

        // Final update with complete content
        setMessages([
          ...updatedMessages,
          { ...assistantMessage, content: accumulated },
        ]);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        setMessages([
          ...updatedMessages,
          {
            id: `msg-${Date.now()}-error`,
            role: 'assistant',
            content: `Sorry, something went wrong: ${errorMsg}. Please try again.`,
            timestamp: Date.now(),
          },
        ]);
      } finally {
        setIsLoading(false);
        abortRef.current = null;
      }
    },
    [messages, setMessages]
  );

  return (
    <div
      className="corner-brackets"
      style={{
        background: '#08090d',
        border: '1px solid rgba(255,255,255,0.06)',
        clipPath:
          'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '75vh',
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
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              color: '#4e9af1',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.5px',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            In [*]:
          </span>
          <span
            style={{
              color: '#666',
              fontSize: '11px',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            ai_chat
          </span>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f44747' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f5a623' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4e9af1' }} />
        </div>
      </div>

      {/* Messages area */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px 20px',
          background: 'linear-gradient(180deg, #090b10 0%, #0a0c12 100%)',
        }}
      >
        {messages.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#555',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>💬</div>
            <div style={{ color: '#888', marginBottom: '8px' }}>
              Ask me anything about Thufail Ahamed
            </div>
            <div style={{ fontSize: '11px', color: '#444' }}>
              Powered by Gemini AI
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <ChatMessageComponent key={msg.id} message={msg} />
        ))}

        {isLoading && messages[messages.length - 1]?.role === 'user' && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              marginBottom: '12px',
            }}
          >
            <div
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderLeft: '3px solid #00d4aa',
                borderRadius: '4px',
                padding: '10px 14px',
              }}
            >
              <span
                style={{
                  color: '#00d4aa',
                  fontSize: '12px',
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Thinking...
              </span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}
