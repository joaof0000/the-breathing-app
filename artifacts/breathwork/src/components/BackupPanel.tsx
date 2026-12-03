import { useRef, useState } from 'react';
import { exportBackup, restoreBackup } from '../lib/backup';
import './WeeklySummary.css';

export default function BackupPanel() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');

  const onExport = async () => {
    try { await exportBackup(); setMsg('Backup ready — save it somewhere safe (Drive, email to yourself…).'); }
    catch (e) { setMsg('Could not create the backup: ' + (e instanceof Error ? e.message : 'unknown error')); }
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      const { sessions } = restoreBackup(await f.text());
      setMsg(`Restored. You now have ${sessions} sessions. Reloading…`);
      setTimeout(() => window.location.reload(), 1200);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Could not read that file.');
    }
  };

  return (
    <div className="weekly backup">
      <div className="weekly-title">Backup</div>
      <div className="weekly-empty" style={{ marginBottom: '0.7rem' }}>
        Your history lives on this device only. Save a backup file to move it to a new phone or keep it safe.
      </div>
      <div className="backup-btns">
        <button className="history-export" onClick={onExport}>⬇ Save backup</button>
        <button className="history-export" onClick={() => fileRef.current?.click()}>⬆ Restore backup</button>
        <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={onFile} />
      </div>
      {msg && <div className="backup-msg">{msg}</div>}
    </div>
  );
}
