import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { ForegroundService, Importance } from '@capawesome-team/capacitor-android-foreground-service';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { LocalNotifications } from '@capacitor/local-notifications';
import { currentX } from '../i18n/extra';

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
export async function startSessionService(title: string, body: string, stopLabel: string, onStop: () => void) {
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
      notificationChannelId: CHANNEL, buttons: [{ title: stopLabel, id: STOP_BUTTON }],
    });
    serviceOn = true;
  } catch (err) {
    console.warn('Foreground service unavailable', err);
  }
}

export async function updateSessionService(title: string, body: string, stopLabel: string) {
  if (!isNative || !serviceOn) return;
  try {
    await ForegroundService.updateForegroundService({
      id: 4201, title, body, smallIcon: 'ic_stat_breath', silent: true,
      notificationChannelId: CHANNEL, buttons: [{ title: stopLabel, id: STOP_BUTTON }],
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

// ── System bars (status bar + navigation bar) ───────────────────────────────
/** Light icons on the dark theme, dark icons on the light theme; also tints the browser UI. */
export function syncSystemBars(dark: boolean) {
  try {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#2C1F14' : '#F5EFE0');
  } catch { /* */ }
  if (!isNative) return;
  SystemBars.setStyle({ style: dark ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => { /* */ });
}

// ── Daily reminder (Android local notification) ─────────────────────────────
const REMINDER_KEY = 'breathwork_reminder_v1';
const REMINDER_ID = 7001;
const REMINDER_CHANNEL = 'breathwork-reminders';

export interface ReminderConfig { enabled: boolean; time: string }

export function loadReminder(): ReminderConfig {
  try {
    const raw = JSON.parse(localStorage.getItem(REMINDER_KEY) || 'null');
    if (raw && typeof raw.time === 'string') return { enabled: !!raw.enabled, time: raw.time };
  } catch { /* */ }
  return { enabled: false, time: '20:00' };
}
function saveReminder(c: ReminderConfig) {
  try { localStorage.setItem(REMINDER_KEY, JSON.stringify(c)); } catch { /* */ }
}

export type ReminderResult = 'ok' | 'denied' | 'unsupported' | 'cleared';

async function schedule(time: string) {
  const [hour, minute] = time.split(':').map(n => parseInt(n, 10));
  const x = currentX();
  await LocalNotifications.createChannel({
    id: REMINDER_CHANNEL, name: 'Daily reminder', description: 'Your daily breathing reminder', importance: 3,
  });
  await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
  await LocalNotifications.schedule({
    notifications: [{
      id: REMINDER_ID,
      title: x.reminder.notifTitle,
      body: x.reminder.notifBody,
      channelId: REMINDER_CHANNEL,
      smallIcon: 'ic_stat_breath',
      schedule: { on: { hour, minute }, allowWhileIdle: true },
    }],
  });
}

/** Turn the daily reminder on (at `time`) or off. Only works inside the Android app. */
export async function applyReminder(enabled: boolean, time: string): Promise<ReminderResult> {
  if (!isNative) return 'unsupported';
  try {
    if (!enabled) {
      await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
      saveReminder({ enabled: false, time });
      return 'cleared';
    }
    let perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') perm = await LocalNotifications.requestPermissions();
    if (perm.display !== 'granted') return 'denied';
    await schedule(time);
    saveReminder({ enabled: true, time });
    return 'ok';
  } catch (err) {
    console.warn('Reminder failed', err);
    return 'denied';
  }
}

/** Re-create the reminder on app start so its text follows the current language. */
export async function refreshReminder() {
  if (!isNative) return;
  const c = loadReminder();
  if (!c.enabled) return;
  try { await schedule(c.time); } catch { /* */ }
}
