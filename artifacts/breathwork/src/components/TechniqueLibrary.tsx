import { useEffect, useMemo, useState } from 'react';
import { TECH_LABELS, YT_LINKS } from '../data/techniques';
import { STYLE_DESC, LEVEL_DESC, LIB_TEXT } from '../i18n/libDesc';
import { levelOf, type Level } from '../data/safety';
import { LIBRARY_TECHS, byLevel, goalsOf, metaOf, type Style } from '../data/techMeta';
import { GOAL_BUTTONS } from '../data/goals';
import GoalIcon from './GoalIcon';
import { InfoContent } from './InfoDrawer';
import type { InfoEntry } from '../i18n/lang';
import '../components/InfoDrawer.css';
import { useFavorites } from '../hooks/useFavorites';
import { loadSessions } from '../hooks/useSessionStorage';
import { useLang } from '../i18n/LangContext';
import { useX } from '../i18n/extra';
import './TechniqueLibrary.css';

interface Props {
  /** Start (or switch to) a technique. */
  onStart: (tech: string) => void;
  /** Page: back arrow. Sheet: close button. */
  onClose: () => void;
  mode?: 'page' | 'sheet';
  initialQuery?: string;
  currentTech?: string;
}

const LEVELS: Level[] = ['gentle', 'intermediate', 'advanced'];
const STYLES: Style[] = ['slow', 'paced', 'humming', 'nostril', 'cooling', 'vigorous', 'retention'];

export default function TechniqueLibrary({ onStart, onClose, mode = 'page', initialQuery = '', currentTech }: Props) {
  const { t, lang } = useLang();
  const x = useX();
  const LT = LIB_TEXT[lang];
  const [open, setOpen] = useState<string[]>([]);
  const info = t.info as Record<string, { intro: string[]; note?: string } | undefined>;
  const clean = (v: string) => v.replace(/\*\*/g, '');
  const L = x.lib;
  const { favorites, toggleFavorite } = useFavorites();
  const [query, setQuery] = useState(initialQuery);
  const [goal, setGoal] = useState<string>('all');
  const [level, setLevel] = useState<Level | 'all'>('all');
  const [style, setStyle] = useState<Style | 'all'>('all');
  const [advOpen, setAdvOpen] = useState(false);

  useEffect(() => {
    if (mode !== 'sheet') return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  const goalLabels = t.goals as Record<string, { label: string; sub: string }>;
  const name = (id: string) => TECH_LABELS[id] ?? id;

  const recent = useMemo(() => {
    const seen: string[] = [];
    for (const s of [...loadSessions()].sort((a, b) => b.ts - a.ts)) {
      if (!seen.includes(s.tech) && LIBRARY_TECHS.includes(s.tech) && s.tech !== 'custom') seen.push(s.tech);
      if (seen.length >= 4) break;
    }
    return seen;
  }, []);

  const filtering = query.trim() !== '' || goal !== 'all' || level !== 'all' || style !== 'all';

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LIBRARY_TECHS.filter(id => {
      if (id === 'custom' && (goal !== 'all' || style !== 'all' || level !== 'all')) return false;
      if (q && !(name(id).toLowerCase().includes(q) || id.includes(q))) return false;
      if (goal !== 'all' && !goalsOf(id).includes(goal)) return false;
      if (level !== 'all' && levelOf(id) !== level) return false;
      if (style !== 'all' && metaOf(id).style !== style) return false;
      return true;
    }).sort(byLevel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, goal, level, style]);

  const gentle = matches.filter(id => levelOf(id) !== 'advanced');
  const advanced = matches.filter(id => levelOf(id) === 'advanced');
  // Advanced practices stay tucked away unless someone asks for them (filter, search or the button).
  const showAdvanced = advOpen || level === 'advanced' || (query.trim() !== '' && advanced.length > 0);

  const Card = ({ id }: { id: string }) => {
    const lv = levelOf(id);
    const m = metaOf(id);
    const fav = favorites.includes(id);
    return (
      <li className={`lib-card lib-card--${lv}${currentTech === id ? ' lib-card--current' : ''}`}>
        <div className="lib-card-main">
          <div className="lib-card-top">
            <span className="lib-card-name">{name(id)}</span>
            <span className={`level-chip level-${lv}`}>{x.level[lv]}</span>
          </div>
          <div className="lib-card-meta">{L.styles[m.style]} · {L.origins[m.origin]}</div>
          {info[id]?.intro?.[0] && !open.includes(id) && (
            <p className={`lib-card-desc${open.includes(id) ? ' open' : ''}`}>{clean(info[id]!.intro[0])}</p>
          )}
          <div className="lib-card-links">
            {info[id] ? (
              <button className="lib-link" onClick={() => setOpen(o => o.includes(id) ? o.filter(i => i !== id) : [...o, id])}>
                {open.includes(id) ? LT.less : LT.more} {open.includes(id) ? '▲' : '▼'}
              </button>
            ) : null}
            {YT_LINKS[id] && (
              <a className="lib-link" href={YT_LINKS[id]} target="_blank" rel="noopener noreferrer">▶ {LT.watch}</a>
            )}
          </div>
        </div>
        <div className="lib-card-actions">
          <button
            className={`lib-fav${fav ? ' on' : ''}`}
            onClick={() => toggleFavorite(id)}
            aria-pressed={fav}
            aria-label={`${L.favorites}: ${name(id)}`}
          >{fav ? '♥' : '♡'}</button>
          <button className="lib-start" onClick={() => onStart(id)}>{L.start}</button>
        </div>
        {open.includes(id) && info[id] && (
            <div className="info-drawer open lib-card-more">
              <div className="info-body">
                <InfoContent entry={info[id] as unknown as InfoEntry} tech={id} ytHref={YT_LINKS[id]} />
              </div>
            </div>
          )}
      </li>
    );
  };

  const quickRow = (label: string, ids: string[]) => ids.length > 0 && (
    <div className="lib-quick">
      <div className="lib-label">{label}</div>
      <div className="lib-quick-chips">
        {ids.map(id => <button key={id} className="lib-chip" onClick={() => onStart(id)}>{name(id)}</button>)}
      </div>
    </div>
  );

  const body = (
    <div className={`lib lib--${mode}`} role={mode === 'sheet' ? 'dialog' : undefined} aria-modal={mode === 'sheet' ? true : undefined} aria-label={L.title}>
      <div className="lib-head">
        <button className="lib-back" onClick={onClose} aria-label={L.close}>{mode === 'sheet' ? '×' : '←'}</button>
        <h2 className="lib-title">{L.title}</h2>
      </div>

      <input
        className="lib-search"
        type="search"
        placeholder={L.search}
        value={query}
        onChange={e => setQuery(e.target.value)}
        aria-label={L.search}
      />

      {!filtering && (<>
        {quickRow(`★ ${L.favorites}`, favorites.filter(id => LIBRARY_TECHS.includes(id)))}
        {quickRow(L.recent, recent)}
      </>)}

      <div className="lib-filter">
        <div className="lib-label">{L.goal}</div>
        <div className="lib-chips" role="group" aria-label={L.goal}>
          <button className={`lib-chip${goal === 'all' ? ' on' : ''}`} onClick={() => setGoal('all')}>{L.all}</button>
          {GOAL_BUTTONS.map(g => (
            <button key={g.key} className={`lib-chip${goal === g.key ? ' on' : ''}`} onClick={() => setGoal(g.key)}>
              <GoalIcon name={g.key} size={18} fallback={g.icon} /> {goalLabels[g.key]?.label ?? g.label}
            </button>
          ))}
        </div>
      </div>
      {goal !== 'all' && <p className="lib-cat-desc">{goalLabels[goal]?.sub}</p>}
      <div className="lib-filter">
        <div className="lib-label">{L.level}</div>
        <div className="lib-chips" role="group" aria-label={L.level}>
          <button className={`lib-chip${level === 'all' ? ' on' : ''}`} onClick={() => setLevel('all')}>{L.all}</button>
          {LEVELS.map(lv => (
            <button key={lv} className={`lib-chip${level === lv ? ' on' : ''}`} onClick={() => setLevel(lv)}>{x.level[lv]}</button>
          ))}
        </div>
        {level !== 'all' && <p className="lib-cat-desc">{LEVEL_DESC[lang][level]}</p>}
      </div>
      <div className="lib-filter">
        <div className="lib-label">{L.style}</div>
        <div className="lib-chips" role="group" aria-label={L.style}>
          <button className={`lib-chip${style === 'all' ? ' on' : ''}`} onClick={() => setStyle('all')}>{L.all}</button>
          {STYLES.map(s => (
            <button key={s} className={`lib-chip${style === s ? ' on' : ''}`} onClick={() => setStyle(s)}>{L.styles[s]}</button>
          ))}
        </div>
        {style !== 'all' && <p className="lib-cat-desc">{STYLE_DESC[lang][style]}</p>}
      </div>

      <div className="lib-count" aria-live="polite">{matches.length} {L.count}</div>

      {matches.length === 0 && <p className="lib-none">{L.none}</p>}

      <ul className="lib-list">
        {gentle.map(id => <Card key={id} id={id} />)}
      </ul>

      {advanced.length > 0 && (
        <section className="lib-adv">
          <button className="lib-adv-toggle" onClick={() => setAdvOpen(o => !o)} aria-expanded={showAdvanced}>
            ⚠ {L.advTitle} ({advanced.length}) {showAdvanced ? '▲' : '▼'}
          </button>
          {showAdvanced && (<>
            <p className="lib-adv-note">{L.advNote}</p>
            <ul className="lib-list">
              {advanced.map(id => <Card key={id} id={id} />)}
            </ul>
          </>)}
        </section>
      )}
    </div>
  );

  if (mode === 'sheet') {
    return (
      <div className="lib-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
        {body}
      </div>
    );
  }
  return <div className="lib-page">{body}</div>;
}
