import { useEffect, useMemo, useState } from 'react';

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = Math.floor(totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function CuppingTimer({ presets }) {
  const [phaseId, setPhaseId] = useState(presets[1]?.id || presets[0]?.id);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  const phase = useMemo(() => presets.find((preset) => preset.id === phaseId) || presets[0], [phaseId, presets]);
  const remaining = Math.max((phase?.duration || 0) - elapsed, 0);
  const progress = phase?.duration ? Math.min((elapsed / phase.duration) * 100, 100) : 0;

  useEffect(() => {
    if (!running) return undefined;
    const id = window.setInterval(() => setElapsed((current) => current + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  function selectPhase(nextPhaseId) {
    setPhaseId(nextPhaseId);
    setElapsed(0);
    setRunning(false);
  }

  function resetTimer() {
    setElapsed(0);
    setRunning(false);
  }

  if (!phase) return null;

  return (
    <section className="panel timer-panel" aria-label="Cupping timer">
      <div className="timer-head">
        <div>
          <span className="section-label in-panel">Cupping Timer</span>
          <h2>{phase.label}</h2>
          <p>{phase.detail}</p>
        </div>
        <div className={`timer-state ${running ? 'running' : ''}`}>{running ? 'Live' : elapsed > 0 ? 'Paused' : 'Ready'}</div>
      </div>

      <div className="timer-face">
        <div>
          <span>Elapsed</span>
          <strong>{formatTime(elapsed)}</strong>
        </div>
        <div>
          <span>Remaining</span>
          <strong>{formatTime(remaining)}</strong>
        </div>
      </div>
      <div className="timer-progress"><span style={{ width: `${progress}%` }} /></div>

      <div className="phase-rail" aria-label="Timer phases">
        {presets.map((preset) => (
          <button key={preset.id} className={preset.id === phaseId ? 'selected' : ''} type="button" onClick={() => selectPhase(preset.id)}>
            {preset.label}
          </button>
        ))}
      </div>

      <div className="timer-controls">
        <button className="timer-reset" type="button" onClick={resetTimer}>Reset</button>
        <button className="timer-primary" type="button" onClick={() => setRunning((current) => !current)}>
          {running ? 'Pause' : elapsed > 0 ? 'Resume' : 'Start'}
        </button>
      </div>
    </section>
  );
}
