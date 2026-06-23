export function SamplesScreen({ activeClass, samples, scoreColor, setActiveSample, onNavigate }) {
  const remaining = samples.filter((sample) => sample.status !== 'complete').length;

  return (
    <div className="scroll-page">
      <div className="blind-mode">Blind Mode <span>{remaining} remaining · {activeClass.name}</span></div>
      {samples.map((sample) => {
        const active = sample.status === 'active';
        const done = sample.status === 'complete';
        const metadata = sample.metadata || {};
        const sampleDetail = done && sample.flavors?.length > 0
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
