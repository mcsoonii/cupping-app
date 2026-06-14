export function ArchiveScreen({ history, scoreColor }) {
  return (
    <div className="scroll-page">
      <div className="stat-row">
        {['23|Sessions', '184|Samples', '85.3|Avg'].map((entry, index) => {
          const [value, label] = entry.split('|');
          return <div className="stat-card" key={label}><strong style={{ color: index === 2 ? 'var(--olive)' : undefined }}>{value}</strong><span>{label}</span></div>;
        })}
      </div>
      <section className="panel">
        <div className="section-label in-panel">Your tendencies</div>
        <div className="descriptor-row archive">
          {['Scores acidity high', 'Favors naturals', 'Strong on florals', 'Consistent body'].map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>
      <div className="section-label outer">Session History</div>
      {history.map((item) => (
        <div className="history-row" key={item.name}>
          <div>
            <h2>{item.name}</h2>
            <p>{item.date} · {item.samples} samples · {item.role}</p>
          </div>
          <strong style={{ color: scoreColor(item.avg) }}>{item.avg.toFixed(1)}<span>avg</span></strong>
        </div>
      ))}
    </div>
  );
}
