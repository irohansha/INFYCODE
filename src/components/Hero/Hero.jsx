import React, { useEffect, useRef, useState, useCallback } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Play, X, Sparkles } from "lucide-react";

// ─── Slide Data ────────────────────────────────────────────────────────────────
const SLIDES = [
  {
    kicker: "Career-first Learning",
    title1: "Master Coding.",
    title2: "Build Your Future.",
    description:
      "Structured learning, live guidance, and real projects — refined for every screen and every goal.",
    tag1: "Adaptive UI",
    tag2: "Live Mentorship",
    accent: "#38bdf8",
  },
  {
    kicker: "Expert-Led Curriculum",
    title1: "Learn From the",
    title2: "Best. Grow Fast.",
    description:
      "Move from confusion to clarity with mentor support, practical labs, and a cleaner learning journey.",
    tag1: "Expert Mentors",
    tag2: "Hands-on Labs",
    accent: "#818cf8",
  },
  {
    kicker: "Your Career Starts Here",
    title1: "Beginner to",
    title2: "Job-Ready.",
    description:
      "Progress through focused tracks, portfolio work, and career prep that keeps momentum high.",
    tag1: "Portfolio Projects",
    tag2: "Career Support",
    accent: "#34d399",
  },
];

// Placeholder image URLs (swap in real ones)
const IMAGES = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400&q=85",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1400&q=85",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1400&q=85",
];

const TOTAL = SLIDES.length;

// ─── Component ────────────────────────────────────────────────────────────────
export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev
  const [animating, setAnimating] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef(0);
  const progressRef = useRef(null);
  const AUTO_DELAY = 6000;

  const goTo = useCallback(
    (next, dir = 1) => {
      if (animating || next === current) return;
      setDirection(dir);
      setPrev(current);
      setAnimating(true);
      setCurrent(next);
      setProgress(0);
      setTimeout(() => {
        setPrev(null);
        setAnimating(false);
      }, 820);
    },
    [animating, current]
  );

  const goNext = useCallback(() => goTo((current + 1) % TOTAL, 1), [current, goTo]);
  const goPrev = useCallback(() => goTo((current - 1 + TOTAL) % TOTAL, -1), [current, goTo]);

  // Auto-advance with progress bar
  useEffect(() => {
    if (showVideo) return;
    setProgress(0);
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / AUTO_DELAY) * 100, 100);
      setProgress(pct);
      if (elapsed < AUTO_DELAY) {
        progressRef.current = requestAnimationFrame(tick);
      } else {
        goNext();
      }
    };
    progressRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(progressRef.current);
  }, [current, showVideo, goNext]);

  // Touch swipe
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) delta > 0 ? goNext() : goPrev();
  };

  const scrollToCourses = () =>
    document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" });

  const slide = SLIDES[current];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cal+Sans&family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .h-root {
          position: relative;
          width: 100%;
          min-height: min(88svh, 920px);
          overflow: hidden;
          background: #040d1a;
          font-family: 'DM Sans', sans-serif;
          touch-action: pan-y pinch-zoom;
        }

        /* ── Ambient background ── */
        .h-ambient {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .h-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.5;
          transition: background 1.2s ease;
        }
        .h-orb-a { top: -12%; left: -6%; width: 600px; height: 600px; animation: orbA 16s ease-in-out infinite alternate; }
        .h-orb-b { bottom: -10%; right: 5%; width: 480px; height: 480px; animation: orbB 14s ease-in-out infinite alternate; }
        .h-orb-c { top: 30%; left: 40%; width: 300px; height: 300px; animation: orbC 10s ease-in-out infinite alternate; opacity: 0.18; }
        .h-noise {
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          opacity: 0.03;
          mix-blend-mode: overlay;
        }
        .h-grid {
          position: absolute; inset: 0;
          background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(ellipse at center, rgba(0,0,0,0.7) 0%, transparent 75%);
        }

        /* ── Image panel ── */
        .h-image-wrap {
          position: absolute;
          right: clamp(16px, 3.5vw, 52px);
          top: clamp(40px, 5vw, 60px);
          bottom: clamp(40px, 5vw, 60px);
          width: min(54vw, 840px);
          border-radius: 32px;
          overflow: hidden;
          z-index: 1;
          border: 1px solid rgba(255,255,255,0.07);
          box-shadow: 0 48px 120px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.05) inset;
        }
        .h-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 0.82s cubic-bezier(0.4,0,0.2,1), transform 0.82s cubic-bezier(0.4,0,0.2,1);
        }
        .h-image.entering { opacity: 0; transform: scale(1.06); }
        .h-image.active { opacity: 1; transform: scale(1.018); }
        .h-image.leaving { opacity: 0; transform: scale(0.97); }
        .h-image-shade {
          position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background: linear-gradient(90deg, rgba(4,13,26,0.82) 0%, transparent 40%), linear-gradient(180deg, transparent 55%, rgba(4,13,26,0.65) 100%);
        }
        .h-image-corner {
          position: absolute; bottom: 0; right: 0; left: 0; height: 180px; z-index: 2; pointer-events: none;
          background: linear-gradient(0deg, rgba(4,13,26,0.55), transparent);
        }

        /* ── Frosted accent bar on image ── */
        .h-image-badge {
          position: absolute;
          top: 20px; left: 20px; z-index: 3;
          display: flex; align-items: center; gap: 8px;
          padding: 8px 14px;
          border-radius: 999px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          backdrop-filter: blur(14px);
          color: rgba(255,255,255,0.85);
          font-size: 11px; font-weight: 600; letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .h-image-badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #22d3ee;
          box-shadow: 0 0 8px #22d3ee;
          animation: pulse 2s ease-in-out infinite;
        }

        /* ── Left content ── */
        .h-content {
          position: absolute;
          z-index: 2;
          top: 50%;
          left: clamp(20px, 7vw, 110px);
          transform: translateY(-50%);
          width: min(600px, 48vw);
        }

        .h-kicker {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 6px 12px; border-radius: 999px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(8px);
          color: rgba(255,255,255,0.7);
          font-size: 10.5px; font-weight: 600; letter-spacing: 0.13em;
          text-transform: uppercase;
          margin-bottom: 18px;
          animation: fadeUp 0.6s ease both;
        }
        .h-kicker svg { width: 13px; height: 13px; opacity: 0.7; }

        .h-title {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(2.6rem, 5.2vw, 4.6rem);
          font-weight: 800;
          line-height: 0.96;
          letter-spacing: -0.04em;
          color: #fff;
          animation: fadeUp 0.65s 0.06s ease both;
        }
        .h-title-grad {
          background: linear-gradient(135deg, #fff 20%, var(--accent, #38bdf8) 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          display: block;
        }

        .h-rule {
          display: block;
          width: 64px; height: 3px;
          border-radius: 999px;
          margin: 20px 0;
          background: var(--accent, #38bdf8);
          box-shadow: 0 0 20px var(--accent, #38bdf8);
          opacity: 0.8;
          animation: fadeUp 0.65s 0.12s ease both;
        }

        .h-desc {
          color: rgba(255,255,255,0.72);
          font-size: clamp(1rem, 1.6vw, 1.05rem);
          line-height: 1.82;
          max-width: 480px;
          animation: fadeUp 0.65s 0.18s ease both;
        }

        .h-actions {
          display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
          margin-top: 30px;
          animation: fadeUp 0.65s 0.24s ease both;
        }

        .h-btn-primary {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 0 28px; height: 52px;
          border-radius: 999px; border: none;
          background: #fff;
          color: #040d1a;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 700;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
          box-shadow: 0 0 0 1px rgba(255,255,255,0.1), 0 20px 40px rgba(0,0,0,0.3);
        }
        .h-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 0 1px rgba(255,255,255,0.1), 0 28px 50px rgba(0,0,0,0.4);
          filter: brightness(1.05);
        }
        .h-btn-primary svg { width: 16px; height: 16px; }

        .h-btn-ghost {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 0 22px; height: 52px;
          border-radius: 999px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.13);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 600;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: transform 0.25s ease, background 0.25s ease;
        }
        .h-btn-ghost:hover { transform: translateY(-2px); background: rgba(255,255,255,0.12); }

        .h-tags {
          display: flex; gap: 10px; flex-wrap: wrap;
          margin-top: 26px;
          animation: fadeUp 0.65s 0.3s ease both;
        }
        .h-tag {
          padding: 8px 14px; border-radius: 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.09);
          color: rgba(255,255,255,0.7);
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.02em;
          backdrop-filter: blur(8px);
        }

        /* ── Bottom info card ── */
        .h-info-card {
          position: absolute;
          right: clamp(16px, 5vw, 72px);
          bottom: clamp(28px, 5vw, 56px);
          z-index: 3;
          width: min(310px, 90vw);
          padding: 18px 20px 16px;
          border-radius: 24px;
          background: rgba(8,18,36,0.72);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(20px);
          box-shadow: 0 24px 60px rgba(0,0,0,0.32);
          animation: fadeUp 0.65s 0.36s ease both;
        }
        .h-info-card-label {
          font-size: 9px; font-weight: 700; letter-spacing: 0.16em;
          text-transform: uppercase; color: var(--accent, #38bdf8);
          margin-bottom: 8px;
        }
        .h-info-card strong {
          display: block; color: #fff;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 1.05rem; font-weight: 700; line-height: 1.3;
        }
        .h-info-card p {
          margin-top: 7px;
          color: rgba(226,232,240,0.72);
          font-size: 0.86rem; line-height: 1.6;
        }
        .h-info-card-divider {
          margin: 14px 0; height: 1px;
          background: linear-gradient(90deg, rgba(255,255,255,0.12), transparent);
        }
        .h-info-card-row {
          display: flex; align-items: center; gap: 8px;
        }
        .h-info-card-avatar {
          width: 28px; height: 28px; border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          flex-shrink: 0;
        }
        .h-info-card-meta {
          font-size: 11px; color: rgba(255,255,255,0.6); line-height: 1.4;
        }
        .h-info-card-meta strong { color: rgba(255,255,255,0.9); display: block; font-size: 12px; }

        /* ── Slider controls ── */
        .h-controls {
          position: absolute;
          left: clamp(20px, 7vw, 110px);
          bottom: clamp(28px, 5vw, 56px);
          z-index: 3;
          display: flex; align-items: center; gap: 16px;
        }

        .h-num {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 13px; font-weight: 700; color: rgba(255,255,255,0.5);
          letter-spacing: 0.06em; min-width: 32px;
        }
        .h-num span { color: #fff; font-size: 17px; }

        .h-progress-ring { position: relative; width: 46px; height: 46px; }
        .h-progress-ring svg {
          position: absolute; inset: 0;
          transform: rotate(-90deg);
          width: 46px; height: 46px;
        }
        .h-progress-ring-bg { fill: none; stroke: rgba(255,255,255,0.08); stroke-width: 2; }
        .h-progress-ring-fill {
          fill: none; stroke: var(--accent, #38bdf8);
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-dasharray: 120;
          transition: stroke-dashoffset 0.1s linear;
        }
        .h-arrow {
          width: 46px; height: 46px;
          border-radius: 50%; border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(8px);
          color: #fff; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.22s ease, background 0.22s ease, border-color 0.22s ease;
        }
        .h-arrow:hover { transform: translateY(-2px); background: rgba(255,255,255,0.14); border-color: rgba(255,255,255,0.2); }
        .h-arrow svg { width: 18px; height: 18px; }

        .h-dots {
          display: flex; align-items: center; gap: 7px;
        }
        .h-dot {
          border: none; background: none; padding: 0; cursor: pointer;
          width: 7px; height: 7px;
          border-radius: 999px;
          background: rgba(255,255,255,0.25);
          transition: width 0.35s ease, background 0.35s ease;
        }
        .h-dot.active { width: 26px; background: var(--accent, #38bdf8); }

        /* ── Video overlay ── */
        .h-video-overlay {
          position: fixed; inset: 0; z-index: 9999;
          display: flex; align-items: center; justify-content: center;
          background: rgba(0,0,0,0.88);
          backdrop-filter: blur(12px);
          animation: fadeIn 0.35s ease;
        }
        .h-video-box {
          position: relative;
          width: min(90vw, 980px);
          aspect-ratio: 16/9;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 40px 100px rgba(0,0,0,0.6);
          animation: scaleIn 0.38s cubic-bezier(0.22,1,0.36,1);
        }
        .h-video-box iframe { width: 100%; height: 100%; border: none; }
        .h-video-close {
          position: absolute; top: -14px; right: -14px; z-index: 10;
          width: 44px; height: 44px; border-radius: 50%; border: none;
          background: #e11d48; color: #fff; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.2s ease; box-shadow: 0 8px 20px rgba(225,29,72,0.4);
        }
        .h-video-close:hover { transform: scale(1.08); }
        .h-video-close svg { width: 18px; height: 18px; }

        /* ── Animations ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes orbA {
          from { transform: translate(0, 0) scale(1); }
          to { transform: translate(40px, -30px) scale(1.12); }
        }
        @keyframes orbB {
          from { transform: translate(0, 0) scale(1); }
          to { transform: translate(-30px, 25px) scale(1.08); }
        }
        @keyframes orbC {
          from { transform: translate(0, 0) scale(1); }
          to { transform: translate(20px, -15px) scale(1.1); }
        }

        /* ─── Mobile ─── */
        @media (max-width: 1100px) {
          .h-root { min-height: auto; padding-top: 88px; }
          .h-content { position: relative; top: auto; left: auto; transform: none; width: calc(100% - 32px); margin: 0 auto; padding: 24px 0 20px; }
          .h-image-wrap { position: relative; right: auto; top: auto; bottom: auto; width: calc(100% - 32px); height: clamp(220px, 52vw, 420px); margin: 0 auto; }
          .h-info-card { position: relative; right: auto; bottom: auto; width: calc(100% - 32px); margin: 16px auto 0; }
          .h-controls { left: 50%; transform: translateX(-50%); bottom: 20px; }
          .h-root { padding-bottom: 90px; }
          .h-title { font-size: clamp(2rem, 7vw, 3.2rem); }
        }
        @media (max-width: 640px) {
          .h-root { padding-top: 72px; }
          .h-image-wrap { height: 200px; border-radius: 20px; }
          .h-image-badge { display: none; }
          .h-title { font-size: clamp(1.9rem, 9.5vw, 2.8rem); }
          .h-desc { font-size: 0.95rem; }
          .h-btn-primary, .h-btn-ghost { width: 100%; justify-content: center; }
          .h-actions { flex-direction: column; align-items: stretch; }
          .h-info-card { display: none; }
          .h-controls {
            width: calc(100% - 24px); left: 50%; transform: translateX(-50%);
            justify-content: space-between; gap: 10px;
            background: rgba(8,18,36,0.85);
            backdrop-filter: blur(14px);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 20px;
            padding: 10px 14px;
            bottom: 10px;
          }
          .h-dot { width: 6px; height: 6px; }
          .h-dot.active { width: 22px; }
        }
      `}</style>

      <section
        className="h-root"
        style={{ "--accent": slide.accent }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        id="hero"
      >
        {/* Ambient */}
        <div className="h-ambient">
          <div className="h-orb h-orb-a" style={{ background: slide.accent + "66" }} />
          <div className="h-orb h-orb-b" style={{ background: slide.accent + "44" }} />
          <div className="h-orb h-orb-c" style={{ background: "#fff" }} />
          <div className="h-noise" />
          <div className="h-grid" />
        </div>

        {/* Image Panel */}
        <div className="h-image-wrap">
          {IMAGES.map((src, i) => {
            let cls = "";
            if (i === current) cls = animating ? "entering" : "active";
            else if (i === prev) cls = "leaving";
            return (
              <img key={i} src={src} alt={`slide ${i + 1}`} className={`h-image ${cls}`} loading="lazy" />
            );
          })}
          <div className="h-image-shade" />
          <div className="h-image-corner" />
          <div className="h-image-badge">
            <span className="h-image-badge-dot" />
            Live cohorts open
          </div>
        </div>

        {/* Content — re-mounts on slide change for animation */}
        <div className="h-content" key={current}>
          <span className="h-kicker">
            <Sparkles />
            {slide.kicker}
          </span>

          <h1 className="h-title">
            {slide.title1}
            <span className="h-title-grad">{" " + slide.title2}</span>
          </h1>

          <span className="h-rule" />

          <p className="h-desc">{slide.description}</p>

          <div className="h-actions">
            <button className="h-btn-primary" onClick={scrollToCourses} type="button">
              Start Learning <ArrowRight />
            </button>
            <button className="h-btn-ghost" onClick={() => setShowVideo(true)} type="button">
              <Play size={16} fill="currentColor" />
              Watch Intro
            </button>
          </div>

          <div className="h-tags">
            <span className="h-tag">✦ {slide.tag1}</span>
            <span className="h-tag">✦ {slide.tag2}</span>
            <span className="h-tag">✦ Portfolio Projects</span>
          </div>
        </div>

        {/* Info Card */}
        <div className="h-info-card" key={`card-${current}`}>
          <div className="h-info-card-label">Premium Learning Flow</div>
          <strong>Clear paths. Better momentum.</strong>
          <p>Mentor-led journeys, sharper visuals, and clearer next steps for serious learners.</p>
          <div className="h-info-card-divider" />
          <div className="h-info-card-row">
            <div className="h-info-card-avatar" />
            <div className="h-info-card-meta">
              <strong>Joined 3,200+ learners</strong>
              Career-ready in 6 months
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="h-controls">
          <span className="h-num">
            <span>{String(current + 1).padStart(2, "0")}</span>/{String(TOTAL).padStart(2, "0")}
          </span>

          <div className="h-progress-ring">
            <svg viewBox="0 0 46 46">
              <circle className="h-progress-ring-bg" cx="23" cy="23" r="19" />
              <circle
                className="h-progress-ring-fill"
                cx="23" cy="23" r="19"
                style={{
                  strokeDashoffset: 120 - (progress / 100) * 120,
                  stroke: slide.accent,
                }}
              />
            </svg>
          </div>

          <div className="h-dots">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                className={`h-dot ${i === current ? "active" : ""}`}
                onClick={() => goTo(i, i > current ? 1 : -1)}
                type="button"
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          <button className="h-arrow" onClick={goPrev} type="button" aria-label="Previous">
            <ChevronLeft />
          </button>
          <button className="h-arrow" onClick={goNext} type="button" aria-label="Next">
            <ChevronRight />
          </button>
        </div>

        {/* Video Overlay */}
        {showVideo && (
          <div className="h-video-overlay" onClick={() => setShowVideo(false)}>
            <div className="h-video-box" onClick={(e) => e.stopPropagation()}>
              <iframe
                src="https://www.youtube.com/embed/kqtD5dpn9C8?autoplay=1"
                title="Intro Video"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
              <button className="h-video-close" onClick={() => setShowVideo(false)} type="button" aria-label="Close">
                <X />
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}