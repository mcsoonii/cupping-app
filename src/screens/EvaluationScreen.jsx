import { FlavorChip } from '../components/FlavorChip.jsx';
import { ScoreSlider } from '../components/ScoreSlider.jsx';

export function EvaluationScreen({ activeSample, attrs, scores, selectedFlavors, qualities, total, scoreColor, onScore, onQuality, onRemoveFlavor, onOpenFlavorPicker, onNavigate }) {
  return (
    <div className="scroll-page">
      <div className="eval-hero">
        <div className="sample-badge">{activeSample}</div>
        <div>
          <h2>Sample {activeSample}</h2>
          <p>Ethiopia Natural · Lot 12A</p>
        </div>
        <strong style={{ color: scoreColor(Number(total)) }}>{total}<span>/ 100</span></strong>
      </div>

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
