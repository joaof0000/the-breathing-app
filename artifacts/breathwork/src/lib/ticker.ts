/**
 * Frame scheduler that keeps running with the screen off.
 *
 * requestAnimationFrame is frozen by the browser/WebView whenever the page is
 * hidden (screen locked, app in background), which would freeze the breathing
 * timer and silence the cues. While hidden we fall back to a 250 ms timer.
 * The callback signature matches requestAnimationFrame.
 */
let nextId = 1;
const pending = new Map<number, { raf?: number; timer?: number }>();

export function schedule(cb: (now: number) => void): number {
  const id = nextId++;
  const entry: { raf?: number; timer?: number } = {};
  pending.set(id, entry);
  const fire = () => {
    if (!pending.has(id)) return;
    pending.delete(id);
    cb(performance.now());
  };
  if (document.hidden) {
    entry.timer = window.setTimeout(fire, 250);
  } else {
    entry.raf = requestAnimationFrame(fire);
    // If the page is hidden before the frame fires, make sure we still wake up.
    entry.timer = window.setTimeout(fire, 1000);
  }
  return id;
}

export function cancel(id: number | null | undefined) {
  if (id == null) return;
  const e = pending.get(id);
  if (!e) return;
  pending.delete(id);
  if (e.raf !== undefined) cancelAnimationFrame(e.raf);
  if (e.timer !== undefined) clearTimeout(e.timer);
}
