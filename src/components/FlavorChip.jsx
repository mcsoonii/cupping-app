export function FlavorChip({ flavor, onRemove }) {
  return (
    <div className="flavor-chip">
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
