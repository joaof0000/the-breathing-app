import { useEffect, useRef, useState } from 'react';
import { App as CapApp } from '@capacitor/app';
import { useTheme } from 'next-themes';
import GoalScreen from './components/GoalScreen';
import SessionScreen from './components/SessionScreen';
import SacredGeometry from './components/SacredGeometry';
import CoachPage from './components/CoachPage';
import SettingsPage from './components/SettingsPage';
import WelcomeScreen from './components/WelcomeScreen';
import ErrorBoundary from './components/ErrorBoundary';
import ToastHost from './components/ToastHost';
import { isNative, syncSystemBars, refreshReminder } from './lib/native';
import { useX } from './i18n/extra';
import BellyBreathingScreen from './components/BellyBreathingScreen';
import BreathScienceScreen from './components/BreathScienceScreen';
import TechniqueLibrary from './components/TechniqueLibrary';
import { loadProfile } from './hooks/useProfile';
import { loadLastTech } from './hooks/useSessionStorage';
import { LangProvider, useLang } from './i18n/LangContext';
import { LANGS } from './i18n/lang';
import './App.css';
import './components/SacredGeometry.css';

function LangToggle() {
  const { lang, setLang } = useLang();
  const { theme, setTheme } = useTheme();
  return (
    <div className="lang-toggle">
      {LANGS.map(l => (
        <button
          key={l}
          className={`lang-btn ${lang === l ? 'on' : ''}`}
          onClick={() => setLang(l)}
          aria-label={l.toUpperCase()}
        >
          {l.toUpperCase()}
        </button>
      ))}
      <button
        className="lang-btn theme-btn"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle theme"
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? '☀' : '🌙'}
      </button>
    </div>
  );
}

type Page = 'welcome' | 'belly' | 'science' | 'goal' | 'session' | 'library' | 'coach' | 'settings';

function AppInner() {
  const [page, setPage] = useState<Page>(() => {
    const p = loadProfile();
    return p.name ? 'goal' : 'welcome';
  });
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [profile,      setProfile]      = useState(() => loadProfile());
  const [lastTech,     setLastTech]     = useState<string | null>(() => loadLastTech());
  const [scienceFrom,  setScienceFrom]  = useState<'belly' | 'goal'>('goal');
  const [libQuery,     setLibQuery]     = useState('');

  const handleWelcomeDone = (pref?: string) => {
    setProfile(loadProfile());
    setPage(pref === 'learn' ? 'belly' : 'goal');
  };

  const handleSelectTech = (tech: string | null, goalKey?: string) => {
    setSelectedTech(tech);
    setSelectedGoal(goalKey ?? null);
    setPage('session');
  };

  const handleSessionBack = () => {
    setProfile(loadProfile());
    setLastTech(loadLastTech());
    setPage('goal');
    setSelectedTech(null);
  };

  const handleGoalBack = () => {
    setPage('welcome');
  };

  const handleReset = () => {
    setProfile({ name: '', intention: '', lastMatchedGoal: undefined });
    setLastTech(null);
    setPage('welcome');
  };

  const { resolvedTheme } = useTheme();
  useEffect(() => { window.scrollTo(0, 0); }, [page]);
  useEffect(() => { syncSystemBars(resolvedTheme !== 'light'); }, [resolvedTheme]);
  useEffect(() => { void refreshReminder(); }, []);

  // Android back button: one handler for every screen.
  const pageRef = useRef<Page>(page);
  pageRef.current = page;
  const scienceFromRef = useRef(scienceFrom);
  scienceFromRef.current = scienceFrom;
  useEffect(() => {
    if (!isNative) return;
    const sub = CapApp.addListener('backButton', () => {
      switch (pageRef.current) {
        case 'session': window.dispatchEvent(new Event('breathwork:back')); break;
        case 'science': setPage(scienceFromRef.current); break;
        case 'belly':   setPage('goal'); break;
        case 'library': setPage('goal'); break;
        case 'coach':   setPage('goal'); break;
        case 'settings': setPage('goal'); break;
        case 'welcome': void CapApp.exitApp(); break;
        default:        void CapApp.exitApp();
      }
    });
    return () => { void sub.then(h => h.remove()); };
  }, []);

  return (
    <div className="app">
      <ToastHost />
      <div className="grain" />
      <div className="glow glow-1" />
      <div className="glow glow-2" />
      <div className="glow glow-3" />
      <SacredGeometry />

      <LangToggle />

      {page === 'welcome' ? (
        <WelcomeScreen onContinue={handleWelcomeDone} />
      ) : page === 'belly' ? (
        <BellyBreathingScreen
          onContinue={() => { setScienceFrom('belly'); setPage('science'); }}
          onSkip={() => setPage('goal')}
        />
      ) : page === 'science' ? (
        <BreathScienceScreen
          onBack={() => setPage(scienceFrom)}
          onContinue={() => setPage('goal')}
          onSkip={() => setPage('goal')}
        />
      ) : page === 'library' ? (
        <TechniqueLibrary
          initialQuery={libQuery}
          onClose={() => setPage('goal')}
          onStart={tech => handleSelectTech(tech)}
        />
      ) : page === 'coach' ? (
        <CoachPage onClose={() => setPage('goal')} onStartTech={tech => handleSelectTech(tech)} />
      ) : page === 'settings' ? (
        <SettingsPage onClose={() => setPage('goal')} />
      ) : page === 'goal' ? (
        <GoalScreen
          onSelectTech={handleSelectTech}
          name={profile.name}
          intention={profile.intention}
          lastMatchedGoal={profile.lastMatchedGoal}
          onBack={handleGoalBack}
          lastTech={lastTech}
          onProfileUpdate={() => setProfile(loadProfile())}
          onLearnMore={() => { setScienceFrom('goal'); setPage('belly'); }}
          onReset={handleReset}
          onExplore={q => { setLibQuery(q ?? ''); setPage('library'); }}
          onCoach={() => setPage('coach')}
          onSettings={() => setPage('settings')}
        />
      ) : (
        <SessionScreen
          initialTech={selectedTech}
          onBack={handleSessionBack}
          gratitude=""
          goalKey={selectedGoal ?? undefined}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LangProvider>
        <AppInner />
      </LangProvider>
    </ErrorBoundary>
  );
}
