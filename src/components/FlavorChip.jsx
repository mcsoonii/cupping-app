import { flavorStyleVars } from '../data/flavorTaxonomy.js';

export function FlavorChip({ flavor, onRemove }) {
  return (
    <div className="flavor-chip" style={flavorStyleVars(flavor.name)}>
      <i className="flavor-dot" aria-hidden="true" />
      <span>{flavor.name}</span>
      <div className="intensity-dots">
        {[1, 2, 3].map((dot) => <i key={dot} className={dot <= flavor.intensity ? 'on' : ''} />)}
      </div>
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label={`Remove ${flavor.name}`}>
          x
        </button>
      )}
    </div>
  );
}
