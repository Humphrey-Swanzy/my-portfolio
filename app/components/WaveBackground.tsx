"use client";

import { useEffect, useRef } from "react";

interface WaveBackgroundProps {
  className?: string;
}

export default function WaveBackground({ className = "" }: WaveBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    const drawWave = (
      yOffset: number,
      amplitude: number,
      frequency: number,
      speed: number,
      opacity: number,
      width: number,
      height: number
    ) => {
      ctx.beginPath();
      ctx.moveTo(0, height / 2);

      for (let x = 0; x <= width; x += 2) {
        const y =
          yOffset +
          Math.sin(x * frequency + time * speed) * amplitude +
          Math.sin(x * frequency * 0.5 + time * speed * 0.7) * amplitude * 0.5 +
          Math.sin(x * frequency * 1.5 + time * speed * 1.3) * amplitude * 0.3;
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      // Draw multiple wave layers for the silky dune effect
      const waves = [
        { yOff: height * 0.15, amp: 20, freq: 0.003, speed: 0.04, opacity: 0.04 },
        { yOff: height * 0.25, amp: 30, freq: 0.004, speed: 0.03, opacity: 0.06 },
        { yOff: height * 0.35, amp: 25, freq: 0.005, speed: 0.05, opacity: 0.05 },
        { yOff: height * 0.45, amp: 35, freq: 0.003, speed: 0.035, opacity: 0.07 },
        { yOff: height * 0.5, amp: 40, freq: 0.004, speed: 0.025, opacity: 0.08 },
        { yOff: height * 0.55, amp: 30, freq: 0.006, speed: 0.045, opacity: 0.06 },
        { yOff: height * 0.65, amp: 35, freq: 0.003, speed: 0.03, opacity: 0.07 },
        { yOff: height * 0.72, amp: 25, freq: 0.005, speed: 0.055, opacity: 0.05 },
        { yOff: height * 0.8, amp: 30, freq: 0.004, speed: 0.04, opacity: 0.06 },
        { yOff: height * 0.88, amp: 20, freq: 0.006, speed: 0.035, opacity: 0.04 },
      ];

      for (const w of waves) {
        drawWave(w.yOff, w.amp, w.freq, w.speed, w.opacity, width, height);
      }

      time += 1;
      animationId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
