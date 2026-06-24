export function SamplesScreen({
  activeClass,
  samples,
  blindModeActive = false,
  blindLocked = true,
  canReveal = false,
  revealedAt = null,
  revealedBy = null,
  users = {},
  scoreColor,
  setActiveSample,
  onNavigate,
  onReveal,
}) {
  const remaining = samples.filter((sample) => sample.status !== 'complete').length;
  const revealedByUser = revealedBy ? users[revealedBy] : null;

  return (
    <div className="scroll-page">
      {blindModeActive && (
        <section className="panel host-controls">
          <div className="section-label in-panel">Host Controls</div>
          <p>{blindLocked ? 'Blind mode active · Reveal pending' : 'Samples revealed'}</p>
          {blindLocked && canReveal && <button type="button" onClick={onReveal}>Reveal Samples</button>}
          {blindLocked && !canReveal && <button type="button" disabled>Only the host can reveal samples</button>}
          {!blindLocked && <strong>Samples revealed</strong>}
        </section>
      )}
      <div className="blind-mode">
        <span className="blind-mode-copy">
          <b>{blindLocked ? 'Blind mode active · Reveal pending' : 'Samples revealed'}</b>
          <em>
            {blindLocked
              ? `${remaining} remaining · ${activeClass.name}`
              : `Revealed by ${revealedByUser?.displayName || 'Host'} · ${activeClass.name}`}
          </em>
        </span>
      </div>
      {samples.map((sample) => {
        const active = sample.status === 'active';
        const done = sample.status === 'complete';
        const metadata = sample.metadata || {};
        const sampleDetail = !blindLocked
          ? `${metadata.coffeeName || 'Undisclosed'} · ${metadata.country || '-'} · ${metadata.process || '-'}`
          : done
          ? 'Results hidden until reveal'
          : `Blind ${metadata.blindCode || sample.id} · metadata hidden until reveal`;

        return (
          <button key={sample.id} className={`sample-row ${sample.status}`} type="button" onClick={() => {
            setActiveSample(sample.id);
            onNavigate('evaluation');
          }}>
            <strong>{sample.id}</strong>
            <span>
              <b>{active ? 'In Progress' : done ? 'Complete' : 'Pending'}</b>
              <em>{sampleDetail}</em>
            </span>
            {!blindLocked && done && sample.score && <i style={{ color: scoreColor(sample.score) }}>{sample.score.toFixed(1)}<small>/ 100</small></i>}
            {active && <i className="arrow">-&gt;</i>}
          </button>
        );
      })}
    </div>
  );
}
