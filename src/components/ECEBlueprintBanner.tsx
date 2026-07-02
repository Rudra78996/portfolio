"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";

export function ECEBlueprintBanner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const onMouseLeave = () => {
      mouseRef.current.active = false;
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);

    const drawGrid = () => {
      ctx.strokeStyle = "rgba(113, 113, 122, 0.08)";
      ctx.lineWidth = 1;
      
      const gridSpacing = 20;
      
      // Vertical lines
      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      
      // Horizontal lines
      for (let y = 0; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Center axis lines
      ctx.strokeStyle = "rgba(113, 113, 122, 0.18)";
      ctx.lineWidth = 1.5;
      
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();
    };

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Draw engineering grid
      drawGrid();

      // Render Oscilloscope waves
      const waves = [
        { freq: 0.015, amp: 20, speed: 1.5, color: "rgba(113, 113, 122, 0.25)" }, // Carrier wave
        { freq: 0.03, amp: 12, speed: -2.5, color: "rgba(113, 113, 122, 0.35)" },  // Harmonic 1
        { freq: 0.008, amp: 30, speed: 0.8, color: "rgba(113, 113, 122, 0.15)" },  // Envelope modulation
      ];

      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 1.2;

        for (let x = 0; x < width; x++) {
          // Base math sine wave
          let y = Math.sin(x * wave.freq + time * wave.speed) * wave.amp;

          // Mouse proximity interference (Gaussian ripple)
          if (mouseRef.current.active) {
            const dx = x - mouseRef.current.x;
            const dist = Math.abs(dx);
            if (dist < 120) {
              // Mouse modulation calculation
              const factor = Math.exp(-(dist * dist) / (2 * 45 * 45)); // Gaussian envelope
              const mouseMod = Math.sin(x * 0.08 - time * 6) * 18;
              y = y * (1 - factor) + mouseMod * factor;
            }
          }

          // Center the wave vertically
          const finalY = height / 2 + y;

          if (x === 0) {
            ctx.moveTo(x, finalY);
          } else {
            ctx.lineTo(x, finalY);
          }
        }
        ctx.stroke();
      });

      // Render technical indicators overlay
      ctx.font = "bold 8px monospace";
      ctx.fillStyle = "rgba(113, 113, 122, 0.5)";
      ctx.fillText("MODE: AC_COUPLING", 12, 18);
      ctx.fillText(`FREQ: ${(1.2 + Math.sin(time * 0.2) * 0.2).toFixed(3)} MHz`, 12, 30);
      ctx.fillText(`VPP: 5.00V`, 12, 42);

      // Render mouse tracking coordinate box
      if (mouseRef.current.active) {
        ctx.fillStyle = "rgba(113, 113, 122, 0.08)";
        ctx.fillRect(width - 95, 10, 85, 30);
        ctx.strokeStyle = "rgba(113, 113, 122, 0.2)";
        ctx.strokeRect(width - 95, 10, 85, 30);

        ctx.fillStyle = "rgba(113, 113, 122, 0.7)";
        ctx.fillText(`CH1 X: ${mouseRef.current.x.toFixed(0)} px`, width - 90, 22);
        ctx.fillText(`CH1 Y: ${(height / 2 - mouseRef.current.y).toFixed(0)} px`, width - 90, 32);
      } else {
        ctx.fillText("TRIG: READY", width - 75, 18);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-[#f9fafb] dark:bg-[#030303] overflow-hidden select-none">
      <Image
        src="/banner.png"
        alt="Intro banner"
        fill
        priority
        sizes="(min-width: 768px) 40vw, 100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-95 contrast-110 saturate-110 dark:opacity-75 dark:contrast-100 dark:saturate-100"
      />
      <div className="absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-black via-black/45 to-transparent pointer-events-none dark:block" />
      <div className="absolute inset-y-0 right-0 hidden w-20 bg-gradient-to-l from-black via-black/45 to-transparent pointer-events-none dark:block" />
      <div className="absolute inset-x-0 bottom-0 hidden h-16 bg-gradient-to-t from-black via-black/55 to-transparent pointer-events-none dark:block" />
      {/* <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" /> */}
    </div>
  );
}
