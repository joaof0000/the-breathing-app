import { useRef, useState, useCallback, useEffect } from 'react';
import { notify } from '../lib/notify';
import { currentX } from '../i18n/extra';

const STORAGE_KEY = 'breathwork_voice_cues_v2';

export interface VoiceCueConfig {
  enabled: boolean;
  gender: 'male' | 'female';
  volume: number;
}

const DEFAULT: VoiceCueConfig = { enabled: true, gender: 'female', volume: 100 };

function load(): VoiceCueConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT, ...JSON.parse(raw) };
  } catch { /* */ }
  return { ...DEFAULT };
}

function save(c: VoiceCueConfig) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(c)); } catch { /* */ }
}

const PHASE_FILES: Record<string, { male: string; female: string }> = {
  inhale: { male: `${import.meta.env.BASE_URL}voice/voice_male_inhale.mp3`,  female: `${import.meta.env.BASE_URL}voice/voice_female_inhale.mp3` },
  hold:   { male: `${import.meta.env.BASE_URL}voice/voice_male_hold.mp3`,    female: `${import.meta.env.BASE_URL}voice/voice_female_hold.mp3` },
  exhale: { male: `${import.meta.env.BASE_URL}voice/voice_male_exhale.mp3`,  female: `${import.meta.env.BASE_URL}voice/voice_female_exhale.mp3` },
};

export function useVoiceCues(getMasterVolume: () => number) {
  const [config, setConfigState] = useState<VoiceCueConfig>(load);
  const configRef = useRef(config);
  useEffect(() => { configRef.current = config; }, [config]);

  const setConfig = useCallback((patch: Partial<VoiceCueConfig>) => {
    setConfigState(prev => {
      const next = { ...prev, ...patch };
      save(next);
      return next;
    });
  }, []);

  // One persistent element, unlocked by a user tap (needed on iOS/Android),
  // then re-pointed at each cue.
  const elRef = useRef<HTMLAudioElement | null>(null);
  const lastWarnRef = useRef(0);

  useEffect(() => {
    const el = new Audio();
    el.preload = 'auto';
    elRef.current = el;
    return () => { el.pause(); el.removeAttribute('src'); el.load(); elRef.current = null; };
  }, []);

  /** Call from a tap handler (e.g. Begin) so later cues are allowed to play. */
  const unlock = useCallback(() => {
    const el = elRef.current;
    if (!el) return;
    const probe = PHASE_FILES.inhale.female;
    el.muted = true;
    el.src = probe;
    const release = () => {
      // Only undo the probe if a real cue hasn't taken over the element.
      if (el.muted && el.src.endsWith(probe.split('/').pop()!)) { el.pause(); el.currentTime = 0; }
      el.muted = false;
    };
    el.play().then(release).catch(() => { el.muted = false; });
  }, []);

  const stop = useCallback(() => {
    const el = elRef.current;
    if (!el) return;
    el.onended = null;
    el.pause();
    try { el.currentTime = 0; } catch { /* */ }
  }, []);

  const play = useCallback((phase: 'inhale' | 'hold' | 'exhale', force = false) => {
    const cfg = configRef.current;
    const el = elRef.current;
    if ((!cfg.enabled && !force) || !el) return;
    // Voice has its own volume; the master slider only mutes it at zero.
    if (!force && getMasterVolume() < 0.001) return;
    const files = PHASE_FILES[phase];
    if (!files) return;

    el.pause();
    el.muted = false;
    el.src = files[cfg.gender];
    el.volume = Math.max(0, Math.min(1, cfg.volume / 100));
    el.play().catch(() => {
      // Blocked or failed: tell the user at most once a minute instead of failing silently.
      const now = Date.now();
      if (now - lastWarnRef.current > 60_000) {
        lastWarnRef.current = now;
        notify(currentX().voice.blocked);
      }
    });
  }, [getMasterVolume]);

  return {
    play,
    /** Tap-to-test: plays Inhale, Hold, Exhale in turn, regardless of settings. */
    test: (gender?: 'male' | 'female') => {
      const el = elRef.current; if (!el) return;
      const g = gender ?? configRef.current.gender;
      const seq: Array<'inhale' | 'hold' | 'exhale'> = ['inhale', 'hold', 'exhale'];
      let i = 0;
      const next = () => {
        if (i >= seq.length) { el.onended = null; return; }
        el.onended = next;
        el.src = PHASE_FILES[seq[i++]][g];
        el.muted = false;
        el.volume = Math.max(0, Math.min(1, configRef.current.volume / 100));
        el.play().catch(() => { el.onended = null; });
      };
      next();
    },
    stop,
    unlock,
    enabled: config.enabled,
    setEnabled: (v: boolean) => setConfig({ enabled: v }),
    gender: config.gender,
    setGender: (v: 'male' | 'female') => setConfig({ gender: v }),
    volume: config.volume,
    setVolume: (v: number) => setConfig({ volume: v }),
  };
}
