'use client';

import { Component, ReactNode, ErrorInfo } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[ErrorBoundary]', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <div
          style={{
            borderLeft: '3px solid #ce9178',
            background: 'rgba(14, 16, 24, 0.65)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            padding: '20px 24px',
            margin: '12px 0',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          <div
            style={{
              fontSize: '12px',
              color: '#ce9178',
              fontWeight: 600,
              marginBottom: '8px',
              letterSpacing: '0.3px',
            }}
          >
            ErrorOutput
          </div>
          <div
            style={{
              fontSize: '13px',
              color: '#a0a0ab',
              lineHeight: '1.6',
              marginBottom: '16px',
            }}
          >
            {this.state.error.message}
          </div>
          <button
            onClick={this.handleReset}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#a0a0ab',
              padding: '6px 16px',
              fontSize: '11px',
              fontFamily: "'JetBrains Mono', monospace",
              cursor: 'pointer',
              letterSpacing: '0.3px',
            }}
          >
            ↻ Restart Cell
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
