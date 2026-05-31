"use client";

import { useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NotebookCellProps {
  cellNumber: number;
  code: string;
  children: ReactNode;
  isRun?: boolean;
  onRunCallback?: () => void;
  isEditable?: boolean;
  onCodeChange?: (val: string) => void;
}

export default function NotebookCell({
  cellNumber,
  code,
  children,
  isRun,
  onRunCallback,
  isEditable = false,
  onCodeChange,
}: NotebookCellProps) {
  const [running, setRunning] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [showOutput, setShowOutput] = useState(isRun ?? false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const handleToggle = () => setShowLineNumbers((prev) => !prev);
    window.addEventListener("toggleLineNumbers", handleToggle);
    return () => window.removeEventListener("toggleLineNumbers", handleToggle);
  }, []);

  const handleRun = () => {
    if (running || showOutput) return;
    setRunning(true);
    onRunCallback?.();
    setTimeout(() => {
      setRunning(false);
      setShowOutput(true);
    }, 600);
  };

  const highlightLine = (line: string): React.ReactNode => {
    if (line.trimStart().startsWith("#"))
      return <span style={{ color: "var(--comment-green)" }}>{line}</span>;
    const keywords = [
      "import",
      "from",
      "as",
      "print",
      "def",
      "class",
      "return",
      "for",
      "in",
      "if",
      "else",
      "elif",
      "while",
      "with",
      "try",
      "except",
      "finally",
      "raise",
      "pass",
      "break",
      "continue",
      "and",
      "or",
      "not",
      "is",
      "None",
      "True",
      "False",
      "lambda",
      "yield",
    ];
    const parts: React.ReactNode[] = [];
    let remaining = line;
    let key = 0;
    while (remaining.length > 0) {
      if (remaining.startsWith('"""') || remaining.startsWith("'''")) {
        const q = remaining.slice(0, 3);
        const ei = remaining.indexOf(q, 3);
        if (ei !== -1) {
          parts.push(
            <span key={key++} style={{ color: "var(--string-orange)" }}>
              {remaining.slice(0, ei + 3)}
            </span>,
          );
          remaining = remaining.slice(ei + 3);
        } else {
          parts.push(
            <span key={key++} style={{ color: "var(--string-orange)" }}>
              {remaining}
            </span>,
          );
          break;
        }
      } else if (remaining.startsWith('"') || remaining.startsWith("'")) {
        const q = remaining[0];
        let e = 1;
        while (e < remaining.length && remaining[e] !== q) {
          if (remaining[e] === "\\") e++;
          e++;
        }
        parts.push(
          <span key={key++} style={{ color: "var(--string-orange)" }}>
            {remaining.slice(0, e + 1)}
          </span>,
        );
        remaining = remaining.slice(e + 1);
      } else if (remaining[0] === " ") {
        let s = 0;
        while (s < remaining.length && remaining[s] === " ") s++;
        parts.push(<span key={key++}>{remaining.slice(0, s)}</span>);
        remaining = remaining.slice(s);
      } else {
        let w = 0;
        while (
          w < remaining.length &&
          ![
            " ",
            "(",
            ")",
            "=",
            ".",
            "[",
            "]",
            "{",
            "}",
            ",",
            ":",
            '"',
            "'",
            "#",
          ].includes(remaining[w])
        )
          w++;
        if (w === 0) w = 1;
        const word = remaining.slice(0, w);
        if (keywords.includes(word))
          parts.push(
            <span key={key++} style={{ color: "var(--keyword-blue)" }}>
              {word}
            </span>,
          );
        else if (/^\d+(\.\d+)?$/.test(word))
          parts.push(
            <span key={key++} style={{ color: "var(--number-green)" }}>
              {word}
            </span>,
          );
        else if (remaining.length > w && remaining[w] === "(")
          parts.push(
            <span key={key++} style={{ color: "#dcdcaa" }}>
              {word}
            </span>,
          );
        else
          parts.push(
            <span key={key++} style={{ color: "#e0e0e0" }}>
              {word}
            </span>,
          );
        remaining = remaining.slice(w);
        if (
          remaining.length > 0 &&
          ["(", ")", "=", ".", "[", "]", "{", "}", ",", ":"].includes(
            remaining[0],
          )
        ) {
          parts.push(
            <span key={key++} style={{ color: "#e0e0e0" }}>
              {remaining[0]}
            </span>,
          );
          remaining = remaining.slice(1);
        }
      }
    }
    return <>{parts}</>;
  };

  return (
    <div style={{ marginBottom: "28px" }} className="w-full">
      {/* ── Code Input Cell (Unified Container) ────────────────────────── */}
      <div
        style={{
          border: "1px solid rgba(255, 255, 255, 0.12)",
          background: "rgba(13, 15, 23, 0.78)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderRadius: "4px",
          overflow: "hidden",
          position: "relative",
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "var(--accent-blue)";
          e.currentTarget.style.boxShadow = "0 0 12px var(--glow-blue)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {/* Real Jupyter Cell Left Focus Indicator */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "4px",
            background: running
              ? "var(--accent-orange)"
              : showOutput
              ? "var(--accent-blue)"
              : "rgba(255, 255, 255, 0.1)",
            transition: "background-color 0.3s ease",
            zIndex: 10,
          }}
        />

        {/* Unified Cell Header (Toolbar Container) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 16px 8px 20px", // added padding left for indicator bar
            background: "rgba(255, 255, 255, 0.02)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontSize: "11px",
            userSelect: "none",
          }}
        >
          {/* Left Side: Jupyter Execution Prompt */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                color: running
                  ? "var(--accent-orange)"
                  : showOutput
                  ? "var(--accent-blue)"
                  : "var(--text-muted)",
                fontWeight: 600,
                letterSpacing: "0.2px",
              }}
            >
              {running ? "In [*]:" : `In [${cellNumber}]:`}
            </span>
          </div>

          {/* Right Side: Clean Control Spacing */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              onClick={() => setCollapsed(!collapsed)}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                padding: "2px 6px",
                fontSize: "11px",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
              }}
            >
              {collapsed ? "[expand]" : "[collapse]"}
            </button>

            {!showOutput && (
              <button
                onClick={handleRun}
                disabled={running}
                className="btn-glow"
                style={{
                  background: "rgba(0, 212, 170, 0.1)",
                  border: "1px solid rgba(0, 212, 170, 0.25)",
                  color: "var(--accent-teal)",
                  padding: "3px 10px",
                  borderRadius: "3px",
                  cursor: running ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  fontWeight: 600,
                  fontSize: "10.5px",
                  transition: "all 0.2s ease",
                }}
              >
                {running ? (
                  <>
                    <span
                      className="run-spinner"
                      style={{
                        display: "inline-block",
                        width: "8px",
                        height: "8px",
                        border: "1.5px solid currentColor",
                        borderTopColor: "transparent",
                        borderRadius: "50%",
                        animation: "spin 0.8s linear infinite",
                      }}
                    />
                    Running...
                  </>
                ) : (
                  <>
                    {/* Sharp Vector Play SVG to replace unstable Unicode Play character */}
                    <svg
                      width="7"
                      height="8"
                      viewBox="0 0 7 8"
                      fill="none"
                      style={{ display: "block" }}
                    >
                      <path d="M6 4L1 7.4641V0.535898L6 4Z" fill="currentColor" />
                    </svg>
                    Run
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Code Area */}
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div
                style={{
                  padding: "14px 20px 14px 20px",
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: "13px",
                  lineHeight: "1.7",
                  overflowX: "auto",
                  whiteSpace: "pre-wrap",
                  color: "#e4e4e7",
                }}
              >
                {isEditable && editing ? (
                  <div style={{ display: 'flex', width: '100%' }}>
                    {showLineNumbers && (
                      <div style={{ display: 'flex', flexDirection: 'column', paddingRight: '16px' }}>
                        {code.split('\n').map((_, i) => (
                          <span
                            key={i}
                            style={{
                              width: '28px',
                              color: 'rgba(255, 255, 255, 0.22)',
                              textAlign: 'right',
                              userSelect: 'none',
                              fontFamily: 'inherit',
                              fontSize: '12px',
                              lineHeight: '1.7',
                            }}
                          >
                            {i + 1}
                          </span>
                        ))}
                      </div>
                    )}
                    <textarea
                      value={code}
                      onChange={(e) => onCodeChange?.(e.target.value)}
                      onBlur={() => setEditing(false)}
                      autoFocus
                      style={{
                        flex: 1,
                        background: 'transparent',
                        border: 'none',
                        color: '#e4e4e7',
                        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                        fontSize: '13px',
                        lineHeight: '1.7',
                        outline: 'none',
                        resize: 'none',
                        padding: 0,
                        margin: 0,
                        height: `${Math.max(code.split('\n').length, 1) * 22.1}px`,
                        overflow: 'hidden',
                      }}
                    />
                  </div>
                ) : (
                  <div
                    onClick={() => { if (isEditable) setEditing(true); }}
                    style={{ cursor: isEditable ? 'text' : 'default', width: '100%' }}
                  >
                    {code.split("\n").map((line, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start" }}>
                        {showLineNumbers && (
                          <span
                            style={{
                              width: "28px",
                              color: "rgba(255, 255, 255, 0.22)",
                              textAlign: "right",
                              marginRight: "16px",
                              userSelect: "none",
                              fontFamily: "inherit",
                              fontSize: "12px",
                            }}
                          >
                            {i + 1}
                          </span>
                        )}
                        <span style={{ flex: 1 }}>{highlightLine(line)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Output Section (Unified Container) ───────────────────────── */}
      <AnimatePresence>
        {showOutput && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                border: "1px solid rgba(255, 255, 255, 0.08)",
                background: "rgba(10, 11, 16, 0.45)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderRadius: "4px",
                overflow: "hidden",
                position: "relative",
                marginTop: "10px",
              }}
            >
              {/* Real Jupyter Cell Left Focus Indicator for Output */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "4px",
                  background: "var(--accent-teal)",
                  opacity: 0.7,
                  zIndex: 10,
                }}
              />

              {/* Output Header Container */}
              <div
                style={{
                  padding: "6px 16px 6px 20px",
                  background: "rgba(255, 255, 255, 0.015)",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: "11px",
                  color: "var(--accent-teal)",
                  fontWeight: 600,
                  userSelect: "none",
                }}
              >
                Out [{cellNumber}]:
              </div>

              {/* Output Content Wrapper */}
              <div style={{ padding: "20px 20px 20px 20px" }}>{children}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
