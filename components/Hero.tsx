"use client";

import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        // Scale down the raw scroll to avoid excessive motion
        const value = Math.min(120, Math.max(0, y)) * -0.2; // negative to move hill slightly upward as you scroll down
        root.style.setProperty('--parallax', `${value}px`);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={heroRef} className="hero" aria-label="Hero: cat silhouette at sunset on rolling green hill">
      <div className="hero__media" aria-hidden="true">
        {/* Scenic background drawn as scalable vector for crispness and performance */}
        <svg role="img" aria-labelledby="heroTitle heroDesc" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <title id="heroTitle">Cat silhouette against a vibrant sunset over a rolling green hill</title>
          <desc id="heroDesc">A majestic cat sits on a grassy hill at dusk, with a radiant sunset sky transitioning from deep orange to purple.</desc>
          {/* Sky gradient */}
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff6a00"/>
              <stop offset="40%" stopColor="#ff3d3d"/>
              <stop offset="75%" stopColor="#9b2cff"/>
              <stop offset="100%" stopColor="#2f1e6d"/>
            </linearGradient>
            <radialGradient id="sun" cx="50%" cy="45%" r="35%">
              <stop offset="0%" stopColor="#fff1c2"/>
              <stop offset="40%" stopColor="#ffd384"/>
              <stop offset="100%" stopColor="#ff9b3d" stopOpacity="0.8"/>
            </radialGradient>
          </defs>

          {/* Background sky */}
          <rect x="0" y="0" width="1440" height="900" fill="url(#sky)" />

          {/* Sun */}
          <circle cx="900" cy="340" r="180" fill="url(#sun)" opacity="0.9" />

          {/* Distant hills (subtle parallax-less layers) */}
          <path d="M0,640 C240,570 420,630 720,590 C1020,550 1200,590 1440,560 L1440,900 L0,900 Z" fill="#1f7a44" opacity="0.35" />
          <path d="M0,680 C260,610 420,680 700,650 C980,620 1210,660 1440,630 L1440,900 L0,900 Z" fill="#1e8a4d" opacity="0.5" />

          {/* Foreground rolling hill - this layer moves for parallax */}
          <g className="hill-layer">
            <path d="M0,720 C260,660 480,740 720,710 C980,680 1200,720 1440,690 L1440,900 L0,900 Z" fill="#22c55e" />

            {/* Cat silhouette sitting on the hill */}
            <g transform="translate(520,540)">
              {/* Tail */}
              <path d="M80,145 C60,170 40,195 55,210 C75,230 120,200 110,180" fill="none" stroke="#0b0f19" strokeWidth="12" strokeLinecap="round" />
              {/* Body */}
              <path d="M60,160 C60,120 95,95 130,95 C165,95 198,120 198,160 C198,205 170,230 130,230 C90,230 60,205 60,160 Z" fill="#0b0f19" />
              {/* Hind leg */}
              <ellipse cx="110" cy="220" rx="26" ry="20" fill="#0b0f19" />
              {/* Front leg */}
              <rect x="145" y="170" width="18" height="60" rx="9" fill="#0b0f19" />
              {/* Chest */}
              <path d="M130,95 C140,120 145,135 155,145 C165,155 175,165 180,185" fill="#0b0f19" />
              {/* Head with ears */}
              <path d="M160,75 C160,55 175,40 195,40 C215,40 230,55 230,75 C230,97 213,110 195,110 C177,110 160,97 160,75 Z" fill="#0b0f19" />
              <path d="M176,42 L184,20 L198,44 Z" fill="#0b0f19" />
              <path d="M208,42 L216,20 L230,44 Z" fill="#0b0f19" />
            </g>
          </g>
        </svg>
        {/* Dark overlay to ensure text legibility */}
        <div className="hero__overlay" />
      </div>

      <div className="hero__content">
        <div className="hero__inner" role="group" aria-label="Introductory content">
          <h1 className="hero__title">Explore the Wild</h1>
          <p className="hero__subtitle">
            Our mission is to celebrate wildlife through immersive, responsible photography that inspires
            conservation and wonder in every viewer.
          </p>
          <a
            href="#gallery"
            className="hero__cta"
            aria-label="View the wildlife photography gallery"
          >
            View Gallery
          </a>
        </div>
      </div>
    </section>
  );
}
