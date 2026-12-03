/** Tiny toast bus: call notify('message') from anywhere; <ToastHost /> shows it. */
type Listener = (msg: string) => void;
const listeners = new Set<Listener>();

export function notify(message: string) {
  listeners.forEach(l => l(message));
}
export function subscribeToasts(l: Listener) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}
