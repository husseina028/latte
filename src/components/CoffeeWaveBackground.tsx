import React, { useEffect, useRef } from 'react';

interface CoffeeWaveBackgroundProps {
  scrollProgressRef: React.MutableRefObject<number>;
  scrollVelocityRef: React.MutableRefObject<number>;
}

/**
 * Architectural Topographic Coffee-Wave Contours
 * Whisper-thin kinetic ink lines inspired by the fluid crema ribbons in LATTE™'s
 * location artwork. Bends subtly with pointer proximity and scroll velocity
 * while keeping text legibility completely undisturbed.
 */
export const CoffeeWaveBackground: React.FC<CoffeeWaveBackgroundProps> = ({
  scrollProgressRef,
  scrollVelocityRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: width * 0.5, y: height * 0.5, tx: width * 0.5, ty: height * 0.5 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Parallel contour wave families (delicate architectural ink lines)
    const lines = Array.from({ length: 9 }, (_, i) => ({
      offsetY: 0.14 + i * 0.095,
      freq: 0.0014 + (i % 3) * 0.00025,
      amp: 18 + (i % 4) * 9,
      speed: (i % 2 === 0 ? 1 : -1) * (0.00022 + i * 0.00003),
      alpha: 0.045 + (i % 3) * 0.015,
    }));

    let time = 0;
    const render = () => {
      time += 16;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const prog = scrollProgressRef.current;
      const vel = Math.min(Math.abs(scrollVelocityRef.current), 50);
      const surge = 1 + vel * 0.015;

      ctx.clearRect(0, 0, width, height);

      const step = Math.max(24, Math.floor(width / 44));
      for (let i = 0; i < lines.length; i++) {
        const ln = lines[i];
        const phase = time * ln.speed + prog * (5.2 + i * 0.45);
        const yBase =
          (((ln.offsetY * height - prog * height * 0.32) % (height + 160)) +
            height +
            160) %
            (height + 160) -
          80;

        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const dx = x - pointer.x;
          const dy = yBase - pointer.y;
          const dist = Math.hypot(dx, dy);
          const wake =
            Math.exp(-dist * 0.0052) *
            18 *
            Math.sin(dist * 0.018 - time * 0.003);

          const y =
            yBase +
            Math.sin(x * ln.freq + phase) * ln.amp * surge +
            Math.cos(x * ln.freq * 0.48 - phase * 0.6) * (ln.amp * 0.4) +
            wake;

          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = `rgba(92, 47, 14, ${ln.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [scrollProgressRef, scrollVelocityRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};
