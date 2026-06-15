import { BottomNav } from './BottomNav.jsx';
import { Header } from './Header.jsx';

export function AppShell({ screen, authMode = false, activeSample, activeThreadSample, onNavigate, children, overlay }) {
  return (
    <main className="stage">
      <div className="brand">
        <div className="wordmark">CUPR</div>
        <div className="tagline">Collaborative Cupping Protocol</div>
      </div>
      <section className="phone" aria-label="CUPR mobile app">
        <div className="island" />
        {!authMode && <Header screen={screen} activeSample={activeSample} activeThreadSample={activeThreadSample} onNavigate={onNavigate} />}
        <div className="screen-scroll">{children}</div>
        {!authMode && <BottomNav screen={screen} onNavigate={onNavigate} />}
        {overlay}
        <div className="home-indicator" />
      </section>
    </main>
  );
}
