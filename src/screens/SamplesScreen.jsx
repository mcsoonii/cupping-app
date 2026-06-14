export function SamplesScreen({ samples, scoreColor, setActiveSample, onNavigate }) {
  return (
    <div className="scroll-page">
      <div className="blind-mode">Blind Mode <span>3 remaining</span></div>
      {samples.map((sample) => {
        const active = sample.status === 'active';
        const done = sample.status === 'complete';
        return (
          <button key={sample.id} className={`sample-row ${sample.status}`} type="button" onClick={() => {
            setActiveSample(sample.id);
            onNavigate('evaluation');
          }}>
            <strong>{sample.id}</strong>
            <span>
              <b>{active ? 'In Progress' : done ? 'Complete' : 'Pending'}</b>
              {done && sample.flavors?.length > 0 && <em>{sample.flavors.join(' · ')}</em>}
            </span>
            {done && sample.score && <i style={{ color: scoreColor(sample.score) }}>{sample.score.toFixed(1)}<small>/ 100</small></i>}
            {active && <i className="arrow">-&gt;</i>}
          </button>
        );
      })}
    </div>
  );
}
