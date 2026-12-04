import type { ReactNode } from 'react';
import './GoalIcon.css';

/**
 * Animated line icons for each goal. Each one shows its meaning in motion:
 * a sun rising, waves flowing, a moon with drifting Zs, a flame flickering…
 */
const ICONS: Record<string, ReactNode> = {
  // Sun rising over the horizon, rays pulsing
  energy: (
    <>
      <g className="gi-sunrise">
        <circle cx="24" cy="28" r="8" className="gi-fill" />
        <g className="gi-rays">
          <path d="M24 12v4M10 28h4M34 28h4M14.5 18.5l2.8 2.8M33.5 18.5l-2.8 2.8" />
        </g>
      </g>
      <path d="M6 34h36" />
      <path d="M12 40h24" opacity=".5" />
    </>
  ),
  // Target: rings pull inward to the centre
  focus: (
    <>
      <circle cx="24" cy="24" r="18" opacity=".45" />
      <circle cx="24" cy="24" r="11" opacity=".7" />
      <circle cx="24" cy="24" r="18" className="gi-contract" />
      <circle cx="24" cy="24" r="3.2" className="gi-fill gi-core" />
    </>
  ),
  // Eye that blinks
  adhd: (
    <>
      <g className="gi-blink">
        <path d="M5 24c5-8 11-12 19-12s14 4 19 12c-5 8-11 12-19 12S10 32 5 24z" />
        <circle cx="24" cy="24" r="6" />
        <circle cx="24" cy="24" r="2.4" className="gi-fill" />
      </g>
    </>
  ),
  // Waves flowing gently
  calm: (
    <>
      <clipPath id="gi-calm-clip"><rect x="4" y="8" width="40" height="32" rx="6" /></clipPath>
      <g clipPath="url(#gi-calm-clip)">
        <g className="gi-wave gi-wave-a"><path d="M-24 20q6-6 12 0t12 0 12 0 12 0 12 0 12 0 12 0" /></g>
        <g className="gi-wave gi-wave-b"><path d="M-24 29q6-6 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" opacity=".75" /></g>
        <g className="gi-wave gi-wave-c"><path d="M-24 38q6-6 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" opacity=".5" /></g>
      </g>
    </>
  ),
  // Crescent moon, twinkling stars, floating Zs
  sleep: (
    <>
      <path d="M26 9a15 15 0 1 0 13 22A12 12 0 0 1 26 9z" className="gi-moon" />
      <path d="M36 8l1.2 2.8L40 12l-2.8 1.2L36 16l-1.2-2.8L32 12l2.8-1.2z" className="gi-fill gi-twinkle" />
      <path d="M10 10l.8 1.8L12.6 12.6l-1.8.8L10 15.2l-.8-1.8L7.4 12.6l1.8-.8z" className="gi-fill gi-twinkle gi-d2" />
      <text x="30" y="30" className="gi-z gi-z1">z</text>
      <text x="35" y="24" className="gi-z gi-z2">z</text>
    </>
  ),
  // Candle with a flickering flame
  spiritual: (
    <>
      <rect x="19" y="26" width="10" height="16" rx="2" />
      <path d="M24 26v-2" />
      <g className="gi-flame">
        <path d="M24 8c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 2 3 0 0-1 0-3 0-4z" className="gi-fill" />
      </g>
      <circle cx="24" cy="18" r="13" className="gi-halo" />
    </>
  ),
  // Urge: flame that burns down and goes out to smoke
  craving: (
    <>
      <path d="M14 42h20" />
      <g className="gi-burnout">
        <path d="M24 10c6 7 9 12 9 17a9 9 0 0 1-18 0c0-5 3-8 5-11 1.5 3 3 3 4 1 0-2 0-5 0-7z" className="gi-fill" />
      </g>
      <path d="M24 28c-3-3 3-5 0-9" className="gi-smoke" />
    </>
  ),
  // Pressure valve releasing steam
  anger: (
    <>
      <path d="M10 40h28V26a14 14 0 0 0-28 0z" />
      <g className="gi-lid"><path d="M8 22h32" /><path d="M21 22v-4h6v4" /></g>
      <path d="M15 12q-3-4 0-8" className="gi-steam gi-s1" />
      <path d="M24 10q-3-4 0-8" className="gi-steam gi-s2" />
      <path d="M33 12q-3-4 0-8" className="gi-steam gi-s3" />
    </>
  ),
  // Heartbeat line running
  performance: (
    <>
      <circle cx="24" cy="24" r="19" opacity=".35" />
      <path d="M5 26h9l4-10 6 20 5-14 3 4h11" className="gi-ecg" pathLength={100} />
    </>
  ),
  // Heart that beats, with a cross
  health: (
    <>
      <g className="gi-beat">
        <path d="M24 40S7 29 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 11-17 22-17 22z" />
        <path d="M24 17v10M19 22h10" className="gi-fill-stroke" />
      </g>
    </>
  ),
  // Broken ring slowly closing: healing
  trauma: (
    <>
      <circle cx="24" cy="24" r="16" opacity=".25" />
      <circle cx="24" cy="24" r="16" className="gi-mend" pathLength={100} />
      <circle cx="24" cy="24" r="3" className="gi-fill gi-core" />
    </>
  ),
  // Flask with bubbles rising and glowing liquid
  transmute: (
    <>
      <path d="M19 6h10M21 6v12L10 38a3 3 0 0 0 2.6 4.5h22.8A3 3 0 0 0 38 38L27 18V6" />
      <path d="M14 34h20" className="gi-liquid" />
      <circle cx="21" cy="34" r="1.6" className="gi-fill gi-bub gi-b1" />
      <circle cx="26" cy="35" r="1.2" className="gi-fill gi-bub gi-b2" />
      <circle cx="24" cy="33" r="1.4" className="gi-fill gi-bub gi-b3" />
    </>
  ),
  // Sprout growing
  recovery: (
    <>
      <path d="M10 42h28" />
      <path d="M24 42V22" className="gi-stem" pathLength={100} />
      <path d="M24 28c-8 0-12-5-12-11 8 0 12 4 12 11z" className="gi-leaf gi-l1" />
      <path d="M24 22c0-7 4-11 12-12 0 8-4 12-12 12z" className="gi-leaf gi-l2" />
    </>
  ),
  // A small light in the dark that slowly grows
  bleak: (
    <>
      <circle cx="24" cy="24" r="19" opacity=".4" />
      <g className="gi-spark">
        <path d="M24 17v14M17 24h14" />
        <circle cx="24" cy="24" r="3" className="gi-fill" />
      </g>
      <circle cx="24" cy="24" r="11" className="gi-halo gi-halo-slow" />
    </>
  ),
  // A feather drifting down: letting go
  grief: (
    <>
      <g className="gi-feather">
        <path d="M34 8C18 8 11 20 13 34c10 0 19-8 21-26z" />
        <path d="M13 34L30 14" />
        <path d="M18 29l7 1M22 24l7 .5" opacity=".6" />
      </g>
    </>
  ),
};

ICONS.learn = (
  <>
    <path d="M24 8a11 11 0 0 0-6 20c1 1 1.5 2 1.5 4h9c0-2 .5-3 1.5-4A11 11 0 0 0 24 8z" className="gi-bulb" />
    <path d="M20 37h8M21 41h6" />
    <path d="M24 2v2M8 12l2 1.5M40 12l-2 1.5" className="gi-rays" />
  </>
);
ICONS.explore = (
  <>
    <circle cx="24" cy="24" r="18" />
    <g className="gi-needle"><path d="M24 10l5 14-5 14-5-14z" className="gi-fill" /></g>
  </>
);

ICONS.rain = (
  <>
    <path d="M14 26a7 7 0 0 1 1-13.9A9 9 0 0 1 32 14a6 6 0 0 1 1 12z" />
    <path d="M16 32v4M24 32v6M32 32v4" className="gi-drop gi-d1" />
    <path d="M20 36v4M28 36v4" className="gi-drop gi-d2" />
  </>
);
ICONS.ocean = ICONS.calm;
ICONS.wind = (
  <>
    <path d="M6 18h24a6 6 0 1 0-6-6" className="ti-wind ti-w1" pathLength={100} />
    <path d="M6 28h32a6 6 0 1 1-6 6" className="ti-wind ti-w2" pathLength={100} />
  </>
);
ICONS.f528 = <path d="M24 5l4 13 13 4-13 4-4 13-4-13-13-4 13-4z" className="gi-fill gi-twinkle" />;
ICONS.f432 = (
  <>
    <path d="M6 24q6-12 12 0t12 0 12 0" className="ti-trace" pathLength={100} />
    <path d="M6 24q6-12 12 0t12 0 12 0" opacity=".3" />
  </>
);
ICONS.f174 = (
  <>
    <path d="M4 40l13-22 7 11 6-8 14 19z" />
    <circle cx="36" cy="12" r="4" className="gi-fill gi-halo-fill" />
  </>
);
ICONS.f396 = <g className="gi-flame"><path d="M24 6c7 8 11 14 11 20a11 11 0 0 1-22 0c0-6 4-9 6-13 2 3 4 3 5 0 0-2 0-5 0-7z" className="gi-fill" /></g>;
ICONS.f639 = (
  <g className="gi-beat"><path d="M24 40S7 29 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 11-17 22-17 22z" className="gi-fill" /></g>
);
ICONS.f741 = (
  <>
    <path d="M14 10h20l8 10-18 22L6 20z" />
    <path d="M6 20h36M18 10l6 10 6-10M24 42l-6-22M24 42l6-22" opacity=".6" />
    <path d="M38 4v6M35 7h6" className="gi-twinkle" />
  </>
);

export default function GoalIcon({ name, size = 40, fallback }: { name: string; size?: number; fallback?: string }) {
  const art = ICONS[name];
  if (!art) return <span aria-hidden="true">{fallback ?? '·'}</span>;
  return (
    <svg
      className={`goal-svg gi-${name}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {art}
    </svg>
  );
}
