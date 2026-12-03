import { Component, type ReactNode } from 'react';
import { currentX } from '../i18n/extra';
import './ToastHost.css';

interface State { failed: boolean }

/** Catches crashes in the UI and shows a friendly screen instead of a blank page. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State { return { failed: true }; }

  componentDidCatch(error: unknown) {
    console.error('UI crashed:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const x = currentX().errors;
    return (
      <div className="crash">
        <div className="crash-card">
          <div className="crash-icon">🌬️</div>
          <h1>{x.title}</h1>
          <p>{x.body}</p>
          <button onClick={() => window.location.reload()}>{x.reload}</button>
        </div>
      </div>
    );
  }
}
