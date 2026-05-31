'use client';

import React, { useState, useEffect, useCallback } from 'react';

export default function KernelWidget() {
  const [cpu, setCpu] = useState(24);
  const [ram, setRam] = useState(280);
  const [uptime, setUptime] = useState(0);
  const [statusText, setStatusText] = useState('Idle');
  const [statusColor, setStatusColor] = useState('#00d4aa');

  useEffect(() => {
    const handleStatus = (e: Event) => {
      const customEvent = e as CustomEvent<{ status: string; color: string }>;
      if (customEvent.detail) {
        setStatusText(customEvent.detail.status);
        setStatusColor(customEvent.detail.color);
      }
    };
    window.addEventListener('kernelStatusChanged', handleStatus);
    return () => window.removeEventListener('kernelStatusChanged', handleStatus);
  }, []);

  const randomInRange = useCallback((min: number, max: number) => {
    return Math.random() * (max - min) + min;
  }, []);

  // Update CPU and RAM every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(Math.round(randomInRange(12, 35)));
      setRam(Math.round(randomInRange(180, 420)));
    }, 3000);
    return () => clearInterval(interval);
  }, [randomInRange]);

  // Uptime counter every second
  useEffect(() => {
    const interval = setInterval(() => {
      setUptime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds: number): string => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div
      className="box-corner"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: 'rgba(10, 12, 18, 0.9)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '11px',
        width: '200px',
        zIndex: 500,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        fontFamily: "'SF Mono', 'Fira Code', 'Cascadia Code', monospace",
        color: '#ccc',
        lineHeight: 1.6,
      }}
    >
      {/* KERNEL label */}
      <div
        style={{
          fontSize: '10px',
          fontWeight: 600,
          color: '#555',
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          marginBottom: '2px',
        }}
      >
        KERNEL
      </div>

      {/* Header */}
      <div
        style={{
          fontWeight: 600,
          color: '#e0e0e0',
          marginBottom: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span
          className="status-dot"
          style={{
            display: 'inline-block',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: statusColor,
            boxShadow: `0 0 4px ${statusColor}`,
          }}
        />
        Kernel: Python 3 | {statusText}
      </div>

      {/* CPU */}
      <div style={{ marginBottom: '6px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '3px',
          }}
        >
          <span style={{ color: '#999' }}>CPU</span>
          <span style={{ color: '#4e9af1' }}>{cpu}%</span>
        </div>
        <div
          style={{
            height: '4px',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <div
            className="bar-shimmer"
            style={{
              position: 'relative',
              height: '100%',
              width: `${cpu}%`,
              background: 'linear-gradient(90deg, #3b7dd8, #4e9af1)',
              borderRadius: '2px',
              transition: 'width 1s ease-in-out',
            }}
          />
        </div>
      </div>

      {/* RAM */}
      <div style={{ marginBottom: '8px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '3px',
          }}
        >
          <span style={{ color: '#999' }}>RAM</span>
          <span style={{ color: '#00d4aa' }}>
            {ram}MB / 2048MB
          </span>
        </div>
        <div
          style={{
            height: '4px',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <div
            className="bar-shimmer"
            style={{
              position: 'relative',
              height: '100%',
              width: `${(ram / 2048) * 100}%`,
              background: 'linear-gradient(90deg, #009d7f, #00d4aa)',
              borderRadius: '2px',
              transition: 'width 1s ease-in-out',
            }}
          />
        </div>
      </div>

      {/* Uptime */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '6px',
        }}
      >
        <span style={{ color: '#999' }}>Uptime</span>
        <span style={{ color: '#e0e0e0' }}>{formatUptime(uptime)}</span>
      </div>
    </div>
  );
}
