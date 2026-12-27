"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@heroicons/react/24/outline";

const LINE_GAP = 17;

/** 1 where the air is turbulent, easing to 0 towards the right. */
function turbulence(x: number) {
  const t = Math.min(Math.max((x - 0.4) / 0.42, 0), 1);
  return 1 - t * t * (3 - 2 * t);
}

/**
 * Lines of air crossing the hero photograph, tangled on the left and even on
 * the right. The colour comes from tokens.css.
 */
export function Airflow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const syncRef = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const token = (name: string) =>
      getComputedStyle(canvas).getPropertyValue(name).trim();
    const line = token("--color-light");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let visible = false;
    let frame = 0;
    let last = 0;
    let clock = 8;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = line;
      ctx.lineWidth = 1.25;
      const swell = Math.min(1, height / 420);
      const count = Math.ceil(height / LINE_GAP);
      for (let i = 0; i < count; i++) {
        const y = (i + 0.5) * LINE_GAP;
        ctx.globalAlpha = i % 3 === 0 ? 0.6 : 0.32;
        ctx.beginPath();
        for (let x = 0; x <= width + 8; x += 8) {
          const drift =
            46 * Math.sin(x * 0.0052 - clock * 0.9 + y * 0.011) +
            27 * Math.sin(x * 0.011 - clock * 1.3 - y * 0.021) +
            11 * Math.sin(x * 0.021 - clock * 1.8 + i * 1.7);
          ctx.lineTo(x, y + drift * swell * turbulence(x / width));
        }
        ctx.stroke();
      }
    };
    const tick = (now: number) => {
      clock += Math.min((now - last) / 1000, 0.1) * 0.6;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && !pausedRef.current && !reduced.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    syncRef.current = sync;

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    seen.observe(canvas);
    reduced.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  const toggle = () => {
    pausedRef.current = !paused;
    setPaused(!paused);
    syncRef.current();
  };

  return (
    <>
      <canvas ref={canvasRef} className="airflow" aria-hidden="true" />
      <button
        type="button"
        className="airflow-toggle"
        aria-label={paused ? "Play airflow" : "Pause airflow"}
        onClick={toggle}
      >
        {paused ? (
          <PlayIcon width={20} height={20} aria-hidden="true" />
        ) : (
          <PauseIcon width={20} height={20} aria-hidden="true" />
        )}
      </button>
    </>
  );
}
