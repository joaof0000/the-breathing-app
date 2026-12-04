import CoachPanel from './CoachPanel';
import { useLang } from '../i18n/LangContext';
import { PAGE_TEXT } from '../i18n/pageText';
import './TechniqueLibrary.css';

export default function CoachPage({ onClose, onStartTech }: { onClose: () => void; onStartTech: (t: string) => void }) {
  const { lang } = useLang();
  const P = PAGE_TEXT[lang];
  return (
    <div className="lib-page">
      <div className="lib lib--page">
        <div className="lib-head">
          <button className="lib-back" onClick={onClose} aria-label={P.back}>←</button>
          <h2 className="lib-title">{P.coachTitle}</h2>
        </div>
        <CoachPanel refreshKey={0} onStartTech={onStartTech} />
      </div>
    </div>
  );
}
