import { FlavorChip } from '../components/FlavorChip.jsx';
import { ScoreSlider } from '../components/ScoreSlider.jsx';

export function EvaluationScreen({ activeClass, activeSample, sample, evaluation, blindLocked, attrs, scores, selectedFlavors, qualities, total, scoreColor, onScore, onQuality, onRemoveFlavor, onOpenFlavorPicker, onNavigate }) {
  const metadata = sample?.metadata || {};
  const isBlindLocked = blindLocked ?? (evaluation?.blindMode !== false && !evaluation?.revealTime);
  const descriptive = evaluation?.descriptive;
  const affective = evaluation?.affective;
  const discussion = evaluation?.discussion;

  return (
    <div className="scroll-page">
      <div className="eval-hero">
        <div className="sample-badge">{activeSample}</div>
        <div>
          <h2>Sample {activeSample}</h2>
          <p>{activeClass.name}</p>
        </div>
        <strong style={{ color: scoreColor(Number(total)) }}>{total}<span>/ 100</span></strong>
      </div>

      <section className="panel research-panel">
        <div className="section-label in-panel">Sample metadata</div>
        <div className="research-grid">
          <span><b>Blind</b>{metadata.blindCode || activeSample}</span>
          <span><b>Origin</b>{isBlindLocked ? 'Hidden' : metadata.country || '-'}</span>
          <span><b>Process</b>{isBlindLocked ? 'Hidden' : metadata.process || '-'}</span>
          <span><b>Rest</b>{isBlindLocked ? 'Hidden' : `${metadata.daysOffRoast ?? '-'} days`}</span>
        </div>
        <p>{isBlindLocked ? 'Blind mode active. Identifying sample details unlock after reveal.' : `${metadata.coffeeName || 'Undisclosed'} · ${metadata.region || 'Region TBD'} · batch ${metadata.roastBatchId || '-'}`}</p>
        {!isBlindLocked && metadata.issueFlag && <em>Shipping / staling issue flagged</em>}
      </section>

      <div className="score-list">
        {attrs.map((attr) => (
          <ScoreSlider
            key={attr.id}
            attr={attr}
            value={scores[attr.id]}
            color={scores[attr.id] >= 8.5 ? 'var(--olive)' : scores[attr.id] >= 7.5 ? 'var(--amber)' : 'var(--text-2)'}
            quality={attr.id === 'acidity' ? qualities.acidity : qualities.body}
            onScore={onScore}
            onQuality={onQuality}
          />
        ))}
      </div>

      <section className="panel">
        <div className="panel-head">
          <h3>Flavor Notes</h3>
          <button type="button" onClick={onOpenFlavorPicker}>+ Add</button>
        </div>
        {selectedFlavors.length > 0 ? (
          <div className="chip-wrap">
            {selectedFlavors.map((flavor) => <FlavorChip key={flavor.name} flavor={flavor} onRemove={() => onRemoveFlavor(flavor.name)} />)}
          </div>
        ) : (
          <p className="empty-copy">No flavor notes yet</p>
        )}
      </section>

      <section className="panel research-panel">
        <div className="section-label in-panel">Descriptive data</div>
        <div className="research-grid">
          <span><b>Primary</b>{descriptive?.primaryDescriptor || selectedFlavors[0]?.name || '-'}</span>
          <span><b>Intensity</b>{descriptive?.descriptorIntensity || 2}/3</span>
          <span><b>Confidence</b>{descriptive ? `${Math.round(descriptive.confidence * 100)}%` : 'Not set'}</span>
          <span><b>Defects</b>{descriptive?.defects?.length ? descriptive.defects.join(', ') : 'None'}</span>
        </div>
        <p>{discussion?.sampleComments || descriptive?.flavor || 'Use flavor notes and descriptors to separate sensory description from preference scoring.'}</p>
      </section>

      <section className="panel research-panel">
        <div className="section-label in-panel">Affective / 9-point</div>
        <div className="score-strip compact">
          {[
            ['Aroma', affective?.ninePoint?.aroma],
            ['Flavor', affective?.ninePoint?.flavor],
            ['Balance', affective?.ninePoint?.balance],
            ['Pref', affective?.ninePoint?.preference],
          ].map(([label, value]) => <span key={label}><b>{value || '-'}</b>{label}</span>)}
        </div>
        <p>Impression scores are stored separately from descriptive sensory notes for later profile and agreement analysis.</p>
      </section>

      <div className="descriptor-area">
        <div className="section-label">Quick Descriptors</div>
        <div className="descriptor-row">
          {['Bright', 'Clean', 'Complex', 'Balanced', 'Lingering', 'Winey', 'Syrupy', 'Tart'].map((item) => <button key={item} type="button">{item}</button>)}
        </div>
      </div>

      <div className="page-pad">
        <button className="primary-action full" type="button" onClick={() => onNavigate('samples')}>Save &amp; Continue -&gt;</button>
      </div>
    </div>
  );
}
