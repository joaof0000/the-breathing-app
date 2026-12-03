import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { ForegroundService, Importance } from '@capawesome-team/capacitor-android-foreground-service';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

export const isNative = Capacitor.isNativePlatform();

// ── Haptics ────────────────────────────────────────────────────────────────
const HAPTIC_KEY = 'breathwork_haptics_v1';

export function hapticsEnabled(): boolean {
  try { return localStorage.getItem(HAPTIC_KEY) !== '0'; } catch { return true; }
}
export function setHapticsEnabled(on: boolean) {
  try { localStorage.setItem(HAPTIC_KEY, on ? '1' : '0'); } catch { /* */ }
}

export type HapticKind = 'inhale' | 'exhale' | 'hold' | 'pump' | 'done';

function webVibrate(pattern: number | number[]) {
  try { navigator.vibrate?.(pattern); } catch { /* */ }
}

/** Fire a short haptic cue for a breathing phase. Safe to call anywhere. */
export function haptic(kind: HapticKind) {
  if (!hapticsEnabled()) return;
  if (isNative) {
    const run = async () => {
      switch (kind) {
        case 'inhale': await Haptics.impact({ style: ImpactStyle.Medium }); break;
        case 'exhale':
          await Haptics.impact({ style: ImpactStyle.Light });
          setTimeout(() => { void Haptics.impact({ style: ImpactStyle.Light }); }, 140);
          break;
        case 'hold': await Haptics.impact({ style: ImpactStyle.Light }); break;
        case 'pump': await Haptics.impact({ style: ImpactStyle.Light }); break;
        case 'done': await Haptics.notification({ type: NotificationType.Success }); break;
      }
    };
    run().catch(() => webVibrate(30));
    return;
  }
  switch (kind) {
    case 'inhale': webVibrate(60); break;
    case 'exhale': webVibrate([30, 80, 30]); break;
    case 'hold':   webVibrate(25); break;
    case 'pump':   webVibrate(40); break;
    case 'done':   webVibrate([80, 100, 80, 100, 160]); break;
  }
}

// ── Screen-off session (Android foreground service) ─────────────────────────
const CHANNEL = 'breathwork-session';
const STOP_BUTTON = 1;
let serviceOn = false;
let buttonHandle: { remove: () => Promise<void> } | null = null;

/** Keep the session alive with the screen off and show a lock-screen Stop button. */
export async function startSessionService(title: string, body: string, onStop: () => void) {
  if (!isNative || serviceOn) return;
  try {
    const perm = await ForegroundService.checkPermissions();
    if (perm.display !== 'granted') await ForegroundService.requestPermissions();
    await ForegroundService.createNotificationChannel({
      id: CHANNEL, name: 'Breathing session', description: 'Shown while a session is running', importance: Importance.Low,
    });
    buttonHandle = await ForegroundService.addListener('buttonClicked', e => {
      if (e.buttonId === STOP_BUTTON) onStop();
    });
    await ForegroundService.startForegroundService({
      id: 4201, title, body, smallIcon: 'ic_stat_breath', silent: true,
      notificationChannelId: CHANNEL, buttons: [{ title: 'Stop', id: STOP_BUTTON }],
    });
    serviceOn = true;
  } catch (err) {
    console.warn('Foreground service unavailable', err);
  }
}

export async function updateSessionService(title: string, body: string) {
  if (!isNative || !serviceOn) return;
  try {
    await ForegroundService.updateForegroundService({
      id: 4201, title, body, smallIcon: 'ic_stat_breath', silent: true,
      notificationChannelId: CHANNEL, buttons: [{ title: 'Stop', id: STOP_BUTTON }],
    });
  } catch { /* */ }
}

export async function stopSessionService() {
  if (!isNative || !serviceOn) return;
  serviceOn = false;
  try { await buttonHandle?.remove(); } catch { /* */ }
  buttonHandle = null;
  try { await ForegroundService.stopForegroundService(); } catch { /* */ }
}

// ── Saving / sharing a file (backup) ───────────────────────────────────────
/** Save text as a file: share sheet on the phone, normal download in a browser. */
export async function saveTextFile(filename: string, text: string, mime = 'application/json') {
  if (isNative) {
    const res = await Filesystem.writeFile({ path: filename, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 });
    await Share.share({ title: filename, url: res.uri, dialogTitle: 'Save your Breathwork backup' });
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: mime }));
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
