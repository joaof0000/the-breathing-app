import { REFERENCE_TABLE } from '../data/techniques';
import { useLang } from '../i18n/LangContext';
import GoalIcon from './GoalIcon';
import TechIcon from './TechIcon';
import './ReferenceTable.css';

// One animated icon per situation row (same order as REFERENCE_TABLE).
const ROW_ICONS: ['g' | 't', string][] = [
  ['g','calm'],['g','sleep'],['g','energy'],['g','spiritual'],['t','chandra'],['g','craving'],['g','transmute'],
  ['g','performance'],['t','wimhof'],['g','health'],['g','focus'],['t','hamsah'],['g','recovery'],['t','sitali'],
  ['t','coherent'],['t','physiosigh'],['g','trauma'],['t','nadi'],['t','ninepurification'],['g','bleak'],['g','recovery'],
];
const stripEmoji = (v: string) => v.replace(/^\S+\s+/, '');

interface Props {
  onActivateTech: (tech: string) => void;
}

export default function ReferenceTable({ onActivateTech }: Props) {
  const { t } = useLang();
  const sit = t.reference.situations as Record<string, string>;

  return (
    <div className="ref-section">
      <div className="ref-title">{t.reference.title}</div>
      <table className="ref-table">
        <thead>
          <tr>
            <th>{t.reference.situation}</th>
            <th>{t.reference.bestChoice}</th>
            <th>{t.reference.alsoTry}</th>
          </tr>
        </thead>
        <tbody>
          {REFERENCE_TABLE.map((row, i) => (
            <tr key={i}>
              <td>
                <span className="ref-sit">
                  {ROW_ICONS[i] && (ROW_ICONS[i][0] === 'g'
                    ? <GoalIcon name={ROW_ICONS[i][1]} size={24} />
                    : <TechIcon name={ROW_ICONS[i][1]} size={24} />)}
                  <span>{stripEmoji(sit[row.situation] ?? row.situation)}</span>
                </span>
              </td>
              <td>
                <span className="ref-link" onClick={() => onActivateTech(row.best.tech)}>
                  {row.best.name}
                </span>
              </td>
              <td>{row.also}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ref-note">{t.reference.tapNote}</p>
    </div>
  );
}
