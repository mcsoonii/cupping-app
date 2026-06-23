import { Avatar } from '../components/AvatarStack.jsx';

const pct = (value) => value == null ? '-' : `${Math.round(value * 100)}%`;
const score = (value) => value == null ? '-' : value.toFixed(1);

function maxValue(items, key, fallback = 1) {
  return Math.max(fallback, ...items.map((item) => Number(item[key]) || 0));
}

function EmptyState({ children }) {
  return <p className="empty-copy">{children}</p>;
}

function SampleRankings({ samples, scoreColor }) {
  const maxAverage = maxValue(samples, 'average', 90);

  return (
    <section className="panel analytics-panel">
      <div className="section-label in-panel">Sample ranking</div>
      {samples.length ? samples.map((sample) => {
        const width = sample.average ? Math.max(12, (sample.average / maxAverage) * 100) : 8;
        return (
          <div className="viz-row" key={sample.sampleId}>
            <div className="viz-label">
              <strong>{sample.rank ? `#${sample.rank}` : '-'}</strong>
              <span>Sample {sample.sampleId}</span>
            </div>
            <div className="viz-track"><i style={{ width: `${width}%`, background: sample.average ? scoreColor(sample.average) : 'var(--border-2)' }} /></div>
            <b style={{ color: sample.average ? scoreColor(sample.average) : undefined }}>{score(sample.average)}</b>
          </div>
        );
      }) : <EmptyState>Sample averages will appear after evaluations are submitted.</EmptyState>}
    </section>
  );
}

function AttributeVariance({ attributes }) {
  const maxVariance = maxValue(attributes, 'variance');

  return (
    <section className="panel analytics-panel">
      <div className="section-label in-panel">Attribute disagreement</div>
      {attributes.length ? attributes.map((item, index) => {
        const width = Math.max(8, (item.variance / maxVariance) * 100);
        const tone = index === 0 ? 'var(--amber)' : index === 1 ? 'var(--olive)' : 'var(--text-3)';
        return (
          <div className="variance-row" key={item.attribute}>
            <div>
              <span>{item.attribute}</span>
              <em>{item.low.toFixed(1)}-{item.high.toFixed(1)}</em>
            </div>
            <div className="viz-track"><i style={{ width: `${width}%`, background: tone }} /></div>
          </div>
        );
      }) : <EmptyState>Variance needs multiple submitted evaluations.</EmptyState>}
    </section>
  );
}

function ParticipantComparison({ participants, users, currentUser, scoreColor }) {
  const maxDelta = Math.max(1, ...participants.map((item) => Math.abs(item.delta || 0)));

  return (
    <section className="panel analytics-panel">
      <div className="section-label in-panel">Personal vs class</div>
      {participants.length ? participants.map((item, index) => {
        const user = users[item.userId];
        const isCurrent = item.userId === currentUser?.id;
        const offset = Math.min(50, (Math.abs(item.delta || 0) / maxDelta) * 46);
        const sideStyle = item.delta >= 0
          ? { left: '50%', width: `${offset}%` }
          : { left: `${50 - offset}%`, width: `${offset}%` };

        return (
          <div className={`participant-viz ${isCurrent ? 'current' : ''}`} key={item.userId}>
            <Avatar initials={user?.initials || '?'} index={index} />
            <div>
              <div className="participant-viz-head">
                <span>{isCurrent ? 'You' : user?.displayName || 'Participant'}</span>
                <b style={{ color: scoreColor(item.average) }}>{score(item.average)}</b>
              </div>
              <div className="delta-track">
                <i />
                <b style={sideStyle} />
              </div>
              <em>{item.delta > 0 ? '+' : ''}{item.delta.toFixed(1)} vs class · {item.tendency}</em>
            </div>
          </div>
        );
      }) : <EmptyState>Participant comparisons need class scores.</EmptyState>}
    </section>
  );
}

function DescriptorPatterns({ descriptors }) {
  return (
    <section className="panel analytics-panel">
      <div className="section-label in-panel">Flavor-note patterns</div>
      {descriptors.length ? descriptors.map((sample) => (
        <div className="descriptor-viz" key={sample.sampleId}>
          <div className="descriptor-viz-head">
            <strong>Sample {sample.sampleId}</strong>
            <span>{sample.shared.length} shared · {sample.divergent.length} divergent</span>
          </div>
          <div className="descriptor-groups">
            {sample.shared.map((item) => <span className="shared" key={item.name}>{item.name}<b>{item.count}</b></span>)}
            {sample.divergent.map((item) => <span className="divergent" key={item.name}>{item.name}<b>{item.count}</b></span>)}
          </div>
        </div>
      )) : <EmptyState>Shared and divergent descriptors will appear after sample notes are submitted.</EmptyState>}
    </section>
  );
}

function AgreementSummary({ summary }) {
  return (
    <section className="panel analytics-panel">
      <div className="section-label in-panel">Agreement summary</div>
      {summary ? (
        <div className="insight-grid">
          <span><b>Most agreed</b>Sample {summary.mostAgreedSample}</span>
          <span><b>Most divisive</b>Sample {summary.mostDivisiveSample}</span>
          <span><b>Widest spread</b>{summary.widestSpreadAttributes.join(' / ')}</span>
        </div>
      ) : <EmptyState>Agreement summary needs completed class data.</EmptyState>}
    </section>
  );
}

export function ResultsScreen({ activeClass, analytics, timerLog, users, currentUser, scoreColor, blindLocked = false }) {
  const safeAnalytics = blindLocked ? null : analytics;
  const sampleAverages = safeAnalytics?.sampleAverages || [];
  const attributeVariance = safeAnalytics?.attributeVariance || [];
  const participantComparisons = safeAnalytics?.participantComparisons || [];
  const descriptorBySample = safeAnalytics?.descriptorBySample || [];

  return (
    <div className="scroll-page">
      <div className="stat-row">
        {[
          { value: score(safeAnalytics?.classAverage), label: 'Class avg' },
          { value: safeAnalytics?.participantVariance ?? '-', label: 'Variance' },
          { value: pct(safeAnalytics?.agreementScore), label: 'Agreement' },
        ].map((item, index) => (
          <div className="stat-card" key={item.label}>
            <strong style={{ color: index === 1 ? 'var(--olive)' : undefined }}>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <section className="panel analytics-panel">
        <div className="section-label in-panel">Class insight</div>
        <p>{activeClass?.name || 'Class results'}</p>
        {blindLocked
          ? <EmptyState>Blind mode is active. Rankings, averages, descriptors, agreement, and participant comparisons unlock after reveal.</EmptyState>
          : (
            <div className="research-grid">
              <span><b>Disagreement</b>{pct(safeAnalytics?.disagreementScore)}</span>
              <span><b>Rest trend</b>{safeAnalytics?.restDayTrend || '-'}</span>
              <span><b>Shipping</b>{safeAnalytics?.shippingDelayTrend || '-'}</span>
              <span><b>User tendency</b>{safeAnalytics?.repeatedUserTendency || '-'}</span>
            </div>
          )}
      </section>

      <AgreementSummary summary={safeAnalytics?.agreementSummary} />
      <SampleRankings samples={sampleAverages} scoreColor={scoreColor} />
      <AttributeVariance attributes={attributeVariance} />
      <ParticipantComparison participants={participantComparisons} users={users} currentUser={currentUser} scoreColor={scoreColor} />
      <DescriptorPatterns descriptors={descriptorBySample} />

      <section className="panel analytics-panel">
        <div className="section-label in-panel">Descriptor frequency</div>
        <div className="descriptor-row archive">
          {(safeAnalytics?.descriptorFrequency || []).length > 0
            ? safeAnalytics.descriptorFrequency.map(([name, count]) => <span key={name}>{name} · {count}</span>)
            : <span>Pending evaluations</span>}
        </div>
      </section>

      <section className="panel analytics-panel">
        <div className="section-label in-panel">Timer log</div>
        {timerLog.length > 0 ? timerLog.map((entry) => (
          <div className="setup-row" key={`${entry.phaseId}-${entry.startedAt}`}>
            <span>{entry.label}</span>
            <strong>{entry.startedAt}{entry.endedAt ? `-${entry.endedAt}` : ''}</strong>
          </div>
        )) : <EmptyState>No timer phases logged yet</EmptyState>}
      </section>
    </div>
  );
}
