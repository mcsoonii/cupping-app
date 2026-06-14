import { Avatar } from '../components/AvatarStack.jsx';

export function ResultsScreen({ scoreColor }) {
  const participants = [
    { initials: 'JT', name: 'James T.', scores: [84.25, 87.0], host: true },
    { initials: 'ML', name: 'Mei L.', scores: [85.0, 88.0] },
    { initials: 'Y', name: 'You', scores: [84.25, 86.5] },
    { initials: 'SC', name: 'Sofia C.', scores: [83.0, 83.5] },
  ];
  const attrs = [['Fragrance', 8.5], ['Flavor', 8.25], ['Aftertaste', 7.75], ['Acidity', 8.0], ['Body', 7.5], ['Balance', 7.25], ['Overall', 8.25]];

  return (
    <div className="scroll-page">
      <div className="stat-row">
        {['84.4|Sample A', '86.3|Sample B', '-|Ongoing'].map((entry, index) => {
          const [value, label] = entry.split('|');
          return <div className="stat-card" key={label}><strong style={{ color: index === 1 ? 'var(--olive)' : undefined }}>{value}</strong><span>{label}</span></div>;
        })}
      </div>
      <section className="panel">
        <div className="section-label in-panel">Score Breakdown</div>
        <div className="result-head"><span /><b>Sample A</b><b>Sample B</b></div>
        {participants.map((person, index) => (
          <div className="result-row" key={person.initials}>
            <Avatar initials={person.initials} index={index} />
            <span>{person.name}{person.host ? ' · Host' : ''}</span>
            {person.scores.map((score) => <b key={score} style={{ color: scoreColor(score) }}>{score.toFixed(1)}</b>)}
          </div>
        ))}
      </section>
      <section className="panel">
        <div className="section-label in-panel">Attribute breakdown · Sample B</div>
        {attrs.map(([label, value]) => {
          const color = value >= 8 ? 'var(--olive)' : value >= 7.5 ? 'var(--amber)' : 'var(--text-2)';
          return (
            <div className="attribute-row" key={label}>
              <div><span>{label}</span><b style={{ color }}>{value.toFixed(2)}</b></div>
              <div className="progress-bar"><span style={{ width: `${((value - 6) / 4) * 100}%`, background: color }} /></div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
