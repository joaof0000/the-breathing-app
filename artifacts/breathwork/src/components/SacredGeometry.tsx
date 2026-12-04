import { useEffect } from 'react';
import { computeGlow, SESSIONS_CHANGED } from '../lib/glow';
import './SacredGeometry.css';

export default function SacredGeometry() {
  // Brightness grows with practice (streak, recent days, recent minutes) and,
  // during a long session, keeps rising the longer you stay.
  useEffect(() => {
    const root = document.documentElement;
    let base = computeGlow();
    let sessionStart = 0;
    const apply = () => {
      const live = sessionStart ? Math.min((Date.now() - sessionStart) / (30 * 60000), 1) * 0.3 : 0;
      root.style.setProperty('--glow', String(Math.min(1, base + live * (1 - base))));
    };
    const refresh = () => { base = computeGlow(); apply(); };
    const mo = new MutationObserver(() => {
      const running = document.body.classList.contains('session-running');
      if (running && !sessionStart) sessionStart = Date.now();
      if (!running && sessionStart) { sessionStart = 0; }
      apply();
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener(SESSIONS_CHANGED, refresh);
    const id = window.setInterval(apply, 5000);
    apply();
    return () => { mo.disconnect(); window.removeEventListener(SESSIONS_CHANGED, refresh); window.clearInterval(id); };
  }, []);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className="sacred-geo"
      aria-hidden="true"
    >
      {/* Center */}
      <circle cx="50" cy="50" r="15" />
      {/* Inner ring */}
      <circle cx="50" cy="35"    r="15" />
      <circle cx="50" cy="65"    r="15" />
      <circle cx="37.01" cy="42.5" r="15" />
      <circle cx="62.99" cy="42.5" r="15" />
      <circle cx="37.01" cy="57.5" r="15" />
      <circle cx="62.99" cy="57.5" r="15" />
      {/* Outer ring */}
      <circle cx="50"    cy="20"   r="15" />
      <circle cx="50"    cy="80"   r="15" />
      <circle cx="24.02" cy="35"   r="15" />
      <circle cx="75.98" cy="35"   r="15" />
      <circle cx="24.02" cy="65"   r="15" />
      <circle cx="75.98" cy="65"   r="15" />
      <circle cx="37.01" cy="27.5" r="15" />
      <circle cx="62.99" cy="27.5" r="15" />
      <circle cx="37.01" cy="72.5" r="15" />
      <circle cx="62.99" cy="72.5" r="15" />
      {/* Outer boundary */}
      <circle cx="50" cy="50" r="30" strokeWidth="0.3" />
    </svg>
  );
}
