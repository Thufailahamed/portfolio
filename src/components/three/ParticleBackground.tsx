"use client";

import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Grid config
    const gap = 30; // Spacing between dots
    const baseDotRadius = 1;
    const hoverRadius = 130;
    const maxPush = 6; // Maximum pixel displacement from cursor

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    let isLight = typeof document !== 'undefined' && document.documentElement.classList.contains('light');

    const handleThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      isLight = customEvent.detail === 'light';
    };
    window.addEventListener('themeChanged', handleThemeChange);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation for fluid, lag-free cursor tracking
      const mouse = mouseRef.current;
      if (mouse.targetX === -1000) {
        mouse.x += (-1000 - mouse.x) * 0.1;
        mouse.y += (-1000 - mouse.y) * 0.1;
      } else {
        mouse.x += (mouse.targetX - mouse.x) * 0.15;
        mouse.y += (mouse.targetY - mouse.y) * 0.15;
      }

      // 1. Draw a soft, translucent spotlight gradient centered at the cursor
      if (mouse.x > -500) {
        const spotGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          hoverRadius * 1.5
        );
        if (isLight) {
          spotGlow.addColorStop(0, "rgba(78, 154, 241, 0.08)");
          spotGlow.addColorStop(0.5, "rgba(0, 212, 170, 0.03)");
        } else {
          spotGlow.addColorStop(0, "rgba(78, 154, 241, 0.035)");
          spotGlow.addColorStop(0.5, "rgba(0, 212, 170, 0.01)");
        }
        spotGlow.addColorStop(1, "transparent");
        ctx.fillStyle = spotGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, hoverRadius * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Calculate grid offset to keep dots aligned nicely with the canvas boundaries
      const startX = gap / 2;
      const startY = gap / 2;

      // 2. Render the interactive dot grid
      for (let x = startX; x < width; x += gap) {
        for (let y = startY; y < height; y += gap) {
          let drawX = x;
          let drawY = y;
          let dotRadius = baseDotRadius;
          let opacity = isLight ? 0.08 : 0.06; // Subtle default opacity
          let color = isLight ? "100, 110, 130" : "255, 255, 255"; // Default dots

          if (mouse.x > -500) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < hoverRadius) {
              const force = (hoverRadius - dist) / hoverRadius;
              const easedForce = Math.pow(force, 2); // Eased push effect

              // Apply displacement away from cursor (magnetic push)
              if (dist > 0.1) {
                drawX += (dx / dist) * maxPush * easedForce;
                drawY += (dy / dist) * maxPush * easedForce;
              }

              // Enhance dot radius and color based on proximity
              dotRadius = baseDotRadius + 1.2 * force;
              opacity = (isLight ? 0.08 : 0.06) + 0.34 * force; // Scale up opacity near mouse

              // Blend to high-fidelity blue/teal accents near cursor
              if (force > 0.4) {
                // Interpolate colors: left side of screen leans blue, right leans teal
                if (x < width / 2) {
                  color = `78, 154, 241`; // Blue accent
                } else {
                  color = `0, 212, 170`; // Teal accent
                }
              }
            }
          }

          // Draw dot
          ctx.beginPath();
          ctx.arc(drawX, drawY, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, ${opacity})`;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener('themeChanged', handleThemeChange);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        background: "transparent",
      }}
    />
  );
}
