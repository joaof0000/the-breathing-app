import { useEffect, useRef, useState } from 'react';
import { subscribeToasts } from '../lib/notify';
import './ToastHost.css';

export default function ToastHost() {
  const [msg, setMsg] = useState('');
  const timer = useRef<number | null>(null);
  useEffect(() => subscribeToasts(m => {
    setMsg(m);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(''), 4500);
  }), []);
  if (!msg) return null;
  return <div className="toast-host" role="status" aria-live="polite" onClick={() => setMsg('')}>{msg}</div>;
}
