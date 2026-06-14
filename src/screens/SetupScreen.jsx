function Row({ label, value, unit }) {
  return (
    <div className="setup-row">
      <span>{label}</span>
      <strong>{value}{unit && <em>{unit}</em>}</strong>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="setup-section">
      <div className="section-label">{title}</div>
      <div className="panel no-margin">{children}</div>
    </section>
  );
}

export function SetupScreen({ onNavigate }) {
  return (
    <div className="scroll-page padded">
      <Section title="Grinder">
        <Row label="Model" value="Comandante C40" />
        <Row label="Setting" value="25" unit="clicks" />
      </Section>
      <section className="setup-section">
        <div className="section-label">Water</div>
        <div className="segmented">
          {['Tap', 'Filtered', 'Mineral', 'Custom'].map((item) => <button key={item} className={item === 'Filtered' ? 'selected' : ''} type="button">{item}</button>)}
        </div>
        <div className="panel no-margin">
          <Row label="Source" value="Evian" />
          <Row label="Temperature" value="93" unit="deg C" />
        </div>
      </section>
      <Section title="Dose">
        <Row label="Coffee" value="10.5" unit="g / cup" />
        <Row label="Water" value="150" unit="ml / cup" />
        <Row label="Cups" value="5" unit="per sample" />
      </Section>
      <button className="primary-action full" type="button" onClick={() => onNavigate('samples')}>Join Class -&gt;</button>
    </div>
  );
}
