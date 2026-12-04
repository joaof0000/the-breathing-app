import CalendarReminder from './CalendarReminder';
import BackupPanel from './BackupPanel';
import { useLang } from '../i18n/LangContext';
import { PAGE_TEXT } from '../i18n/pageText';
import './TechniqueLibrary.css';

export default function SettingsPage({ onClose }: { onClose: () => void }) {
  const { lang } = useLang();
  const P = PAGE_TEXT[lang];
  return (
    <div className="lib-page">
      <div className="lib lib--page">
        <div className="lib-head">
          <button className="lib-back" onClick={onClose} aria-label={P.back}>←</button>
          <h2 className="lib-title">{P.settingsTitle}</h2>
        </div>
        <CalendarReminder />
        <BackupPanel />
      </div>
    </div>
  );
}
