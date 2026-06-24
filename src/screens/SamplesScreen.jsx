export function SamplesScreen({
  activeClass,
  samples,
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
      <div className="blind-mode">
        <span className="blind-mode-copy">
          <b>{blindLocked ? 'Blind mode active · Reveal pending' : 'Samples revealed'}</b>
          <em>
            {blindLocked
              ? `${remaining} remaining · ${activeClass.name}`
              : `Revealed by ${revealedByUser?.displayName || 'Host'} · ${activeClass.name}`}
          </em>
        </span>
        {blindLocked && canReveal && <button type="button" onClick={onReveal}>Reveal Samples</button>}
      </div>
      {samples.map((sample) => {
        const active = sample.status === 'active';
        const done = sample.status === 'complete';
        const metadata = sample.metadata || {};
        const sampleDetail = !blindLocked
          ? `${metadata.coffeeName || 'Undisclosed'} · ${metadata.country || '-'} · ${metadata.process || '-'}`
          : done && sample.flavors?.length > 0
          ? sample.flavors.join(' · ')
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
            {done && sample.score && <i style={{ color: scoreColor(sample.score) }}>{sample.score.toFixed(1)}<small>/ 100</small></i>}
            {active && <i className="arrow">-&gt;</i>}
          </button>
        );
      })}
    </div>
  );
}
