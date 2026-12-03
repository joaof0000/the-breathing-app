import { saveTextFile } from './native';

const PREFIX = 'breathwork';
const SESSIONS_KEY = 'breathwork_v4';

interface BackupFile {
  app: 'breathwork';
  version: 1;
  exportedAt: string;
  data: Record<string, string>;
}

/** Everything the app stores (sessions, profile, settings) as one JSON file. */
export function buildBackup(): BackupFile {
  const data: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(PREFIX)) data[k] = localStorage.getItem(k) ?? '';
  }
  return { app: 'breathwork', version: 1, exportedAt: new Date().toISOString(), data };
}

export async function exportBackup() {
  const stamp = new Date().toISOString().slice(0, 10);
  await saveTextFile(`breathwork-backup-${stamp}.json`, JSON.stringify(buildBackup(), null, 2));
}

/** Restore a backup file. Sessions are merged (nothing is lost); settings are replaced. */
export function restoreBackup(text: string): { sessions: number } {
  let parsed: BackupFile;
  try { parsed = JSON.parse(text); } catch { throw new Error('That file is not a valid backup.'); }
  if (!parsed || parsed.app !== 'breathwork' || typeof parsed.data !== 'object') {
    throw new Error('That file is not a Breathwork backup.');
  }
  for (const [k, v] of Object.entries(parsed.data)) {
    if (!k.startsWith(PREFIX) || typeof v !== 'string') continue;
    if (k === SESSIONS_KEY) {
      let incoming: Array<{ ts: number }> = [];
      let current: Array<{ ts: number }> = [];
      try { incoming = JSON.parse(v) || []; } catch { /* */ }
      try { current = JSON.parse(localStorage.getItem(k) || '[]') || []; } catch { /* */ }
      const seen = new Set(current.map(s => s.ts));
      const merged = [...current, ...incoming.filter(s => !seen.has(s.ts))].sort((a, b) => a.ts - b.ts);
      localStorage.setItem(k, JSON.stringify(merged));
    } else {
      localStorage.setItem(k, v);
    }
  }
  let count = 0;
  try { count = (JSON.parse(localStorage.getItem(SESSIONS_KEY) || '[]') || []).length; } catch { /* */ }
  return { sessions: count };
}
