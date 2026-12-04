import type { ReactNode } from 'react';
import GoalIcon from './GoalIcon';
import './GoalIcon.css';

/** Animated line icon per technique, showing how the breath moves. */
const T: Record<string, ReactNode> = {
  wimhof: (
    <g className="ti-spin-slow">
      <path d="M24 5v38M7.5 14.5l33 19M7.5 33.5l33-19" />
      <path d="M20 9l4 4 4-4M20 39l4-4 4 4M9 18.5l5.5 1.5-1.5 5.5M39 29.5l-5.5-1.5 1.5-5.5M9 29.5l5.5-1.5-1.5-5.5M39 18.5l-5.5 1.5 1.5 5.5" opacity=".7" />
    </g>
  ),
  bhastrika: (
    <>
      <path d="M6 16h24a6 6 0 1 0-6-6" className="ti-wind ti-w1" pathLength={100} />
      <path d="M6 26h32a6 6 0 1 1-6 6" className="ti-wind ti-w2" pathLength={100} />
      <path d="M6 36h18" className="ti-wind ti-w3" pathLength={100} />
    </>
  ),
  kapalabhati: <path d="M27 4L11 27h11l-3 17 18-25H26z" className="ti-zap gi-fill" />,
  box: (
    <>
      <rect x="10" y="10" width="28" height="28" rx="3" opacity=".3" />
      <rect x="10" y="10" width="28" height="28" rx="3" className="ti-trace" pathLength={100} />
    </>
  ),
  physiosigh: (
    <>
      <path d="M24 6c8 10 12 16 12 22a12 12 0 0 1-24 0c0-6 4-12 12-22z" className="ti-drop" />
      <ellipse cx="24" cy="42" rx="6" ry="1.8" className="ti-ripple" />
      <ellipse cx="24" cy="42" rx="6" ry="1.8" className="ti-ripple ti-r2" />
    </>
  ),
  '478': (
    <>
      <path d="M6 18h6l3-8 5 18 5-12 3 6h14" className="ti-trace" pathLength={100} />
      <path d="M8 36h32" opacity=".4" />
      <circle cx="24" cy="36" r="2.4" className="gi-fill ti-slide" />
    </>
  ),
  bhramari: (
    <>
      <ellipse cx="24" cy="28" rx="10" ry="8" />
      <path d="M17 24v8M24 21v14M31 24v8" opacity=".6" />
      <ellipse cx="18" cy="16" rx="6" ry="3.5" className="ti-wing ti-wl" />
      <ellipse cx="30" cy="16" rx="6" ry="3.5" className="ti-wing ti-wr" />
      <path d="M40 24q4 3 0 6M44 21q7 6 0 12" className="ti-hum" />
    </>
  ),
  coherent: (
    <>
      <clipPath id="ti-coh"><rect x="4" y="10" width="40" height="28" /></clipPath>
      <g clipPath="url(#ti-coh)"><g className="gi-wave gi-wave-a"><path d="M-24 24q6-12 12 0t12 0 12 0 12 0 12 0 12 0 12 0" /></g></g>
      <circle cx="24" cy="24" r="2.6" className="gi-fill" />
    </>
  ),
  surya: (
    <>
      <circle cx="24" cy="24" r="8" className="gi-fill" />
      <g className="ti-spin-slow"><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M10.6 37.4l4.2-4.2M33.2 14.8l4.2-4.2" /></g>
    </>
  ),
  chandra: (
    <>
      <path d="M28 8a16 16 0 1 0 12 24A13 13 0 0 1 28 8z" className="gi-moon" />
      <circle cx="24" cy="24" r="20" className="gi-halo" />
    </>
  ),
  tummo: (
    <>
      <g className="gi-flame"><path d="M24 5c7 8 11 14 11 20a11 11 0 0 1-22 0c0-6 4-9 6-13 2 3 4 3 5 0 0-2 0-5 0-7z" className="gi-fill" /></g>
      <path d="M24 42c-4 0-6-3-6-6 3 1 5-1 6-4 1 3 3 5 6 4 0 3-2 6-6 6z" opacity=".6" />
    </>
  ),
  hamsah: (
    <g className="ti-spin-slow">
      <circle cx="24" cy="24" r="17" />
      <path d="M24 7a8.5 8.5 0 0 1 0 17 8.5 8.5 0 0 0 0 17" />
      <circle cx="24" cy="15.5" r="2" className="gi-fill" />
    </g>
  ),
  ninepurification: (
    <>
      <path d="M24 40c-7-3-10-9-9-16 5 1 8 4 9 8 1-4 4-7 9-8 1 7-2 13-9 16z" className="ti-petal ti-pc" />
      <path d="M24 38c-9-1-15-6-16-14 6-1 12 2 16 8z" className="ti-petal ti-pl" />
      <path d="M24 38c9-1 15-6 16-14-6-1-12 2-16 8z" className="ti-petal ti-pr" />
      <path d="M24 32c-5-5-5-12 0-18 5 6 5 13 0 18z" className="ti-petal ti-pm gi-fill" />
    </>
  ),
  blink: (
    <g className="gi-blink">
      <path d="M5 24c5-8 11-12 19-12s14 4 19 12c-5 8-11 12-19 12S10 32 5 24z" />
      <circle cx="24" cy="24" r="6" /><circle cx="24" cy="24" r="2.4" className="gi-fill" />
    </g>
  ),
  transmutation: (
    <>
      <path d="M24 40V10M14 20l10-10 10 10" className="ti-up" />
      <circle cx="14" cy="38" r="1.6" className="gi-fill gi-bub gi-b1" />
      <circle cx="34" cy="38" r="1.6" className="gi-fill gi-bub gi-b2" />
      <circle cx="24" cy="44" r="1.4" className="gi-fill gi-bub gi-b3" />
    </>
  ),
  rebirthing: (
    <>
      <path d="M24 24c-4-8-10-9-14-6s-4 9 0 12 10 2 14-6 10-9 14-6 4 9 0 12-10 2-14-6z" opacity=".3" />
      <path d="M24 24c-4-8-10-9-14-6s-4 9 0 12 10 2 14-6 10-9 14-6 4 9 0 12-10 2-14-6z" className="ti-trace" pathLength={100} />
    </>
  ),
  transformational: (
    <g className="ti-spin">
      <path d="M24 24m0 0a3 3 0 0 1 6 0 7 7 0 0 1-14 0 11 11 0 0 1 22 0 15 15 0 0 1-30 0 19 19 0 0 1 38 0" />
    </g>
  ),
  nadi: (
    <>
      <path d="M24 8v32" opacity=".4" />
      <circle cx="14" cy="26" r="6" className="ti-nl gi-fill" />
      <circle cx="34" cy="26" r="6" className="ti-nr gi-fill" />
      <path d="M10 12q14-8 28 0" opacity=".5" />
    </>
  ),
  sitali: (
    <>
      <path d="M8 30c4-10 12-14 16-14s12 4 16 14" opacity=".5" />
      <path d="M18 26c0 6 3 10 6 10s6-4 6-10" />
      <path d="M24 8v8M20 11l4 5 4-5" className="ti-up" />
    </>
  ),
  custom: (
    <path d="M24 5l4 13 13 4-13 4-4 13-4-13-13-4 13-4z" className="gi-fill gi-twinkle" />
  ),
  '55': (
    <>
      <circle cx="24" cy="24" r="16" opacity=".3" />
      <circle cx="24" cy="24" r="16" className="ti-expand" />
      <circle cx="24" cy="24" r="3" className="gi-fill" />
    </>
  ),
  '777': (
    <>
      <path d="M24 42V20" />
      <g className="ti-sway">
        <path d="M24 30c-9 0-13-6-13-13 9 0 13 5 13 13z" />
        <path d="M24 24c0-8 5-13 13-14 0 9-5 14-13 14z" />
      </g>
    </>
  ),
};

export default function TechIcon({ name, size = 28 }: { name: string; size?: number }) {
  const art = T[name];
  if (!art) return <span aria-hidden="true">·</span>;
  return (
    <svg className={`goal-svg ti-${name}`} width={size} height={size} viewBox="0 0 48 48" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {art}
    </svg>
  );
}
export { GoalIcon };
