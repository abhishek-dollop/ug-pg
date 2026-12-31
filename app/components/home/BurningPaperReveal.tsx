"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  hue: number;
}

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  grow: number;
  life: number;
  maxLife: number;
  alpha: number;
}

interface AshParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  life: number;
  maxLife: number;
}

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);

  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, octaves = 5): number {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1;
  let maxAmp = 0;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * smoothNoise(x * frequency, y * frequency);
    maxAmp += amplitude;
    frequency *= 2.04;
    amplitude *= 0.5;
  }
  return value / maxAmp;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function buildBurnData(simW: number, simH: number) {
  const count = simW * simH;
  const burnMap = new Float32Array(count);
  const paperTex = new Float32Array(count);

  const seedX = 11.3;
  const seedY = 4.7;
  let maxVal = 0.001;

  for (let y = 0; y < simH; y++) {
    const ny = y / (simH - 1);
    const edgeY = Math.min(ny, 1 - ny) * 2; // 0 at top/bottom, 1 at center
    for (let x = 0; x < simW; x++) {
      const nx = x / (simW - 1);
      const edgeX = Math.min(nx, 1 - nx) * 2; // 0 at left/right, 1 at center

      // Smooth edge distance so fire starts organically around the perimeter
      const roundedEdge = Math.pow(
        Math.max(0, edgeX * edgeY),
        0.52
      );

      // Slight radial inward bias so the final torn scrap disappears near center-ish
      const dx = (nx - 0.5) * 2;
      const dy = (ny - 0.5) * 2;
      const radial = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 0.78);

      // Multi-octave organic noise for torn jagged paper burning
      const coarse = fbm(nx * 4.8 + seedX, ny * 3.8 + seedY, 5);
      const detail = fbm(nx * 14.5 + seedY, ny * 11.5 + seedX, 3);
      // Slight diagonal breeze so edges don't burn at identical speed
      const breeze = (nx * 0.08 + (1 - ny) * 0.05);

      const raw =
        roundedEdge * 0.58 +
        radial * 0.16 +
        coarse * 0.38 +
        detail * 0.11 +
        breeze;

      const idx = y * simW + x;
      burnMap[idx] = raw;
      if (raw > maxVal) maxVal = raw;

      // Procedural aged parchment texture: rich fiber streaks, foxing speckles, creases & mottling
      const mottle = fbm(nx * 7 + 3.1, ny * 5 + 8.4, 4);
      const fineMottle = fbm(nx * 22 + 5.7, ny * 18 + 1.9, 3);
      const fiberH = smoothNoise(nx * 64 + 1.2, ny * 9 + 4.9);
      const fiberV = smoothNoise(nx * 10 + 7.6, ny * 56 + 2.3);
      const grain = hash2D(x * 1.7 + 9.2, y * 1.7 + 3.5);
      // Subtle paper fold crease lines
      const creaseH = Math.exp(-Math.pow((ny - 0.5) * 28, 2)) * 0.14;
      const creaseV = Math.exp(-Math.pow((nx - 0.5) * 32, 2)) * 0.08;
      // Occasional tiny age spots (foxing)
      const spot = hash2D(x * 0.83 + 41.2, y * 0.83 + 17.6) > 0.992 ? -0.26 : 0;

      paperTex[idx] =
        mottle * 0.36 +
        fineMottle * 0.18 +
        fiberH * 0.16 +
        fiberV * 0.12 +
        grain * 0.18 -
        creaseH -
        creaseV +
        spot;
    }
  }

  // Normalize burnMap to [0, 1]
  for (let i = 0; i < count; i++) {
    burnMap[i] = burnMap[i] / maxVal;
  }

  return { burnMap, paperTex };
}

export function BurningPaperReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDone, setIsDone] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setIsDone(true);
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      setIsDone(true);
      return;
    }

    // Offscreen low-res canvas for photorealistic organic burn shader
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d", { alpha: true });
    if (!maskCtx) {
      setIsDone(true);
      return;
    }

    let width = 0;
    let height = 0;
    let simW = 220;
    let simH = 120;
    let burnMap: Float32Array = new Float32Array(0);
    let paperTex: Float32Array = new Float32Array(0);
    let imageData: ImageData | null = null;

    const sparks: SparkParticle[] = [];
    const smokes: SmokeParticle[] = [];
    const ashes: AshParticle[] = [];
    let edgePoints: Array<{ x: number; y: number }> = [];

    const state = {
      progress: 0,
      hasStarted: false,
      burnFinished: false,
      finishTime: 0,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep simulation crisp & smooth on mobile and desktop
      const aspect = width / height;
      simW = width < 640 ? 180 : 280;
      simH = Math.max(96, Math.round(simW / aspect));
      maskCanvas.width = simW;
      maskCanvas.height = simH;

      const built = buildBurnData(simW, simH);
      burnMap = built.burnMap;
      paperTex = built.paperTex;
      imageData = maskCtx.createImageData(simW, simH);
    };

    resize();

    const drawMaskAndCollectEdges = (progress: number, timeSec: number) => {
      if (!imageData || burnMap.length === 0) return;

      const data = imageData.data;
      // Map [0, 1] -> [-0.08, 1.18] so paper starts 100% intact and ends 100% gone
      const threshold = -0.06 + progress * 1.24;
      const isBurning = progress > 0.004 && progress < 0.995;

      const emberW = 0.036;
      const charW = 0.082;
      const scorchW = 0.185;

      edgePoints = [];
      const edgeStride = simW < 180 ? 3 : 4;

      for (let y = 0; y < simH; y++) {
        const ny = y / (simH - 1);
        const vigY = (ny - 0.5) * 2;
        for (let x = 0; x < simW; x++) {
          const idx = y * simW + x;
          const p = idx * 4;
          const tex = paperTex[idx];

          // Subtle animated flicker near the burn front
          const flicker = isBurning
            ? Math.sin(x * 0.37 + timeSec * 13) *
              Math.cos(y * 0.29 - timeSec * 9.5) *
              0.011
            : 0;

          const diff = burnMap[idx] + flicker - threshold;

          if (diff <= 0) {
            // Fully burned away -> reveal underlying image
            data[p] = 0;
            data[p + 1] = 0;
            data[p + 2] = 0;
            data[p + 3] = 0;
            continue;
          }

          // Collect active burning perimeter coordinates for sparks/smoke/ash
          if (
            isBurning &&
            diff > 0.002 &&
            diff < emberW * 1.15 &&
            (x + y) % edgeStride === 0
          ) {
            edgePoints.push({
              x: (x / (simW - 1)) * width,
              y: (y / (simH - 1)) * height,
            });
          }

          // Rich aged parchment paper color with crisp fiber contrast & warm border vignette
          const nx = x / (simW - 1);
          const vigX = (nx - 0.5) * 2;
          const vignette = Math.min(1, (vigX * vigX + vigY * vigY) * 0.42);
          const grainShift = (tex - 0.48) * 68;

          let r = 228 + grainShift - vignette * 46;
          let g = 208 + grainShift * 0.92 - vignette * 50;
          let b = 172 + grainShift * 0.8 - vignette * 52;
          let a = 255;

          if (diff < emberW) {
            // Incandescent burning fire edge (white-yellow -> orange -> crimson)
            const t = clamp01(diff / emberW);
            const pulse = 0.86 + 0.14 * Math.sin(timeSec * 18 + x * 0.4 + y * 0.3);
            if (t < 0.38) {
              const k = t / 0.38;
              r = 255;
              g = (232 - 86 * k) * pulse;
              b = (152 - 122 * k) * pulse;
            } else {
              const k = (t - 0.38) / 0.62;
              r = (255 - 88 * k) * pulse;
              g = (146 - 106 * k) * pulse;
              b = 30 * (1 - k * 0.7);
            }
            // Soft outer flame feathering
            a = Math.round(clamp01(t * 3.1) * 255);
          } else if (diff < charW) {
            // Curled charred black soot rim with burnt umber edge
            const t = clamp01((diff - emberW) / (charW - emberW));
            const sootNoise = (tex - 0.5) * 24;
            const cr = 26 + t * 56 + sootNoise;
            const cg = 18 + t * 34 + sootNoise * 0.7;
            const cb = 14 + t * 20 + sootNoise * 0.5;
            const blend = Math.pow(t, 1.45);
            r = cr + (135 - cr) * blend * 0.35;
            g = cg + (84 - cg) * blend * 0.35;
            b = cb + (46 - cb) * blend * 0.35;
          } else if (diff < scorchW) {
            // Scorched toasted brown gradient simulating paper heat curl
            const t = clamp01((diff - charW) / (scorchW - charW));
            const ease = t * t * (3 - 2 * t);
            const sr = 104 + (r - 104) * ease;
            const sg = 64 + (g - 64) * ease;
            const sb = 34 + (b - 34) * ease;
            // Subtle shadow darkening just behind the curled rim
            const curlShadow = 1 - Math.sin(t * Math.PI) * 0.14;
            r = sr * curlShadow;
            g = sg * curlShadow;
            b = sb * curlShadow;
          }

          data[p] = Math.max(0, Math.min(255, Math.round(r)));
          data[p + 1] = Math.max(0, Math.min(255, Math.round(g)));
          data[p + 2] = Math.max(0, Math.min(255, Math.round(b)));
          data[p + 3] = Math.max(0, Math.min(255, Math.round(a)));
        }
      }

      maskCtx.putImageData(imageData, 0, 0);
    };

    const spawnParticles = () => {
      if (edgePoints.length === 0) return;

      const isMobile = width < 640;
      const sparkQuota = isMobile ? 5 : 10;
      const smokeQuota = isMobile ? 1 : 2;
      const ashQuota = isMobile ? 1 : 2;

      for (let i = 0; i < sparkQuota; i++) {
        if (sparks.length >= (isMobile ? 90 : 170)) break;
        const pt = edgePoints[Math.floor(Math.random() * edgePoints.length)];
        sparks.push({
          x: pt.x + (Math.random() - 0.5) * 6,
          y: pt.y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 42,
          vy: -(32 + Math.random() * 68),
          size: 1.1 + Math.random() * 2.1,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.75,
          hue: 22 + Math.random() * 30,
        });
      }

      for (let i = 0; i < smokeQuota; i++) {
        if (smokes.length >= (isMobile ? 28 : 48)) break;
        const pt = edgePoints[Math.floor(Math.random() * edgePoints.length)];
        smokes.push({
          x: pt.x + (Math.random() - 0.5) * 14,
          y: pt.y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.42) * 20,
          vy: -(18 + Math.random() * 30),
          radius: 12 + Math.random() * 18,
          grow: 20 + Math.random() * 26,
          life: 0,
          maxLife: 0.9 + Math.random() * 0.9,
          alpha: 0.08 + Math.random() * 0.09,
        });
      }

      for (let i = 0; i < ashQuota; i++) {
        if (ashes.length >= (isMobile ? 28 : 52)) break;
        const pt = edgePoints[Math.floor(Math.random() * edgePoints.length)];
        ashes.push({
          x: pt.x + (Math.random() - 0.5) * 8,
          y: pt.y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 38,
          vy: -(8 + Math.random() * 28),
          size: 2.2 + Math.random() * 4.2,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 6,
          life: 0,
          maxLife: 0.8 + Math.random() * 0.9,
        });
      }
    };

    const updateAndDrawParticles = (dt: number) => {
      // 1. Subtle smoke wisps
      for (let i = smokes.length - 1; i >= 0; i--) {
        const s = smokes[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          smokes.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.radius += s.grow * dt;
        const k = s.life / s.maxLife;
        const alpha = s.alpha * Math.sin(k * Math.PI);

        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius);
        grad.addColorStop(0, `rgba(62, 52, 46, ${alpha})`);
        grad.addColorStop(0.55, `rgba(48, 42, 38, ${alpha * 0.5})`);
        grad.addColorStop(1, "rgba(40, 36, 34, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Burnt paper ash flakes
      for (let i = ashes.length - 1; i >= 0; i--) {
        const a = ashes[i];
        a.life += dt;
        if (a.life >= a.maxLife) {
          ashes.splice(i, 1);
          continue;
        }
        a.vx += Math.sin(a.life * 8 + i) * 18 * dt;
        a.vy += 12 * dt; // light gravity after initial updraft
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        a.angle += a.spin * dt;
        const alpha = (1 - a.life / a.maxLife) * 0.85;

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.angle);
        ctx.fillStyle = `rgba(34, 24, 18, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(-a.size, -a.size * 0.4);
        ctx.lineTo(a.size * 0.6, -a.size * 0.8);
        ctx.lineTo(a.size, a.size * 0.5);
        ctx.lineTo(-a.size * 0.5, a.size * 0.7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 3. Glowing fire sparks & embers
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        sp.vx += Math.sin(sp.life * 14 + i * 2) * 35 * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;

        const k = 1 - sp.life / sp.maxLife;
        ctx.fillStyle = `hsla(${sp.hue}, 100%, ${55 + k * 35}%, ${k})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (0.45 + 0.55 * k), 0, Math.PI * 2);
        ctx.fill();

        // Soft glowing trail
        ctx.strokeStyle = `hsla(${sp.hue - 8}, 100%, 55%, ${k * 0.45})`;
        ctx.lineWidth = sp.size * 0.8;
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(sp.x - sp.vx * 0.032, sp.y - sp.vy * 0.032);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawAmbientGlow = () => {
      if (edgePoints.length === 0) return;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const step = Math.max(1, Math.floor(edgePoints.length / 18));
      for (let i = 0; i < edgePoints.length; i += step) {
        const pt = edgePoints[i];
        const r = width < 640 ? 22 : 34;
        const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, r);
        grad.addColorStop(0, "rgba(255, 130, 30, 0.24)");
        grad.addColorStop(0.5, "rgba(220, 65, 15, 0.09)");
        grad.addColorStop(1, "rgba(180, 30, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    let rafId: number | null = null;
    let lastTime = performance.now();
    let isDisposed = false;

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawMaskAndCollectEdges(state.progress, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(maskCanvas, 0, 0, width, height);
    };

    // Paint frame 0 immediately so the image is completely covered by paper
    renderStatic();
    setCanvasReady(true);

    const loop = (now: number) => {
      if (isDisposed) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const timeSec = now / 1000;

      ctx.clearRect(0, 0, width, height);

      if (state.progress < 1) {
        drawMaskAndCollectEdges(state.progress, timeSec);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(maskCanvas, 0, 0, width, height);
        drawAmbientGlow();
        spawnParticles();
      } else {
        edgePoints = [];
      }

      updateAndDrawParticles(dt);

      const tailDone =
        state.burnFinished &&
        sparks.length === 0 &&
        smokes.length === 0 &&
        ashes.length === 0 &&
        now - state.finishTime > 200;

      if (tailDone) {
        ctx.clearRect(0, 0, width, height);
        rafId = null;
        setIsDone(true);
        return;
      }

      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (state.hasStarted || isDisposed) return;
      state.hasStarted = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (!state.hasStarted) {
        renderStatic();
      }
    });
    ro.observe(container);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 95%",
        once: true,
        onEnter: () => {
          startLoop();
        },
      },
      onStart: () => {
        startLoop();
      },
      onComplete: () => {
        state.burnFinished = true;
        state.finishTime = performance.now();
      },
    });

    tl.to(state, {
      progress: 1,
      delay: 0.65,
      duration: 7.2,
      ease: "power1.inOut",
    });

    return () => {
      isDisposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      style={{
        backgroundColor: canvasReady ? "transparent" : "#e2cfa9",
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
